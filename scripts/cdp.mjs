// Opens one page in headless Chromium over the DevTools protocol.
// Shared by frames.mjs and contrast.mjs. DESKTOP=1 gives 1920x1080 (16:9), DESKTOP=1440 gives 1440x900, else a 390x844 phone.
// Browser: $CHROME_BIN, else the system Chromium, else Playwright's headless shell. The shell
// (Chromium 131) never hydrates a Next 16 dev build, so a current system Chromium is preferred.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Command and arguments for a headless browser listening on the given DevTools port. */
export function browserCommand(port) {
    // GPU=1 draws with the graphics card: needed to see or time WebGL. GPU=intel takes the integrated chip of a
    // two-card laptop (Linux, Mesa), the closest thing here to an ordinary machine. Headless holds 30 fps; PACE=free lets frames run as fast as
    // they can, which shows the headroom but floods the card and makes each canvas look dearer.
    const card = process.env.GPU;
    const angle = card === "intel" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : ["--use-angle=gl"];
    const gpu = card ? [...angle, "--enable-gpu", "--ignore-gpu-blocklist", ...(process.env.PACE === "free" ? ["--disable-gpu-vsync", "--disable-frame-rate-limit"] : [])] : ["--disable-gpu"];
    const common = ["--no-sandbox", ...gpu, "--hide-scrollbars", `--remote-debugging-port=${port}`];
    const system = process.env.CHROME_BIN || ["/usr/bin/chromium", "/usr/bin/google-chrome-stable"].find((p) => existsSync(p));
    if (system) {
        // A throwaway profile: never the user's own browser profile.
        const profile = mkdtempSync(join(tmpdir(), "atlas-chromium-"));
        return [system, ["--headless=new", "--no-first-run", "--no-default-browser-check", `--user-data-dir=${profile}`, ...common, "about:blank"]];
    }
    const root = join(homedir(), ".cache/ms-playwright");
    const shell = readdirSync(root).find((d) => d.startsWith("chromium_headless_shell"));
    if (!shell) throw new Error("no system Chromium and no chromium_headless_shell in ~/.cache/ms-playwright");
    const binDir = join(root, shell);
    return [join(binDir, readdirSync(binDir).find((d) => d.startsWith("chrome")), "headless_shell"), [...common, "about:blank"]];
}

/** Starts the browser of browserCommand(). However this script ends (kill -9 aside), the browser stops and its throwaway profile is deleted. */
export function launch(bin, args, options = {}) {
    const profile = args.find((arg) => arg.startsWith("--user-data-dir="))?.slice("--user-data-dir=".length);
    const proc = spawn(bin, args, { stdio: "ignore", detached: true, ...options });
    process.on("exit", () => {
        // The whole group (detached gives it its own): a helper process left alive would write the profile again.
        try { process.kill(-proc.pid, "SIGKILL"); } catch { /* already stopped, or never started */ }
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
        if (profile) rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 50 });
    });
    // A signal skips "exit" unless something handles it.
    for (const [signal, code] of [["SIGINT", 130], ["SIGTERM", 143], ["SIGHUP", 129]]) process.once(signal, () => process.exit(code));
    return proc;
}

export async function openPage(url, { wait = 2500 } = {}) {
    const port = 33000 + ((process.pid + Math.floor(performance.now())) % 9000);
    const [bin, args] = browserCommand(port);
    const intel = "/usr/share/vulkan/icd.d/intel_icd.json";
    const env = process.env.GPU === "intel" ? { ...process.env, VK_DRIVER_FILES: intel, VK_ICD_FILENAMES: intel } : process.env;
    const proc = launch(bin, args, { env });
    let target;
    for (let i = 0; i < 50 && !target; i++) {
        await sleep(100);
        try {
            target = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === "page");
        } catch { /* not up yet */ }
    }
    if (!target) { proc.kill(); throw new Error("headless shell did not start"); }
    const ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((r) => ws.addEventListener("open", r, { once: true }));
    let seq = 0;
    const pending = new Map();
    ws.addEventListener("message", (e) => {
        const m = JSON.parse(e.data);
        if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); }
    });
    const send = (method, params = {}) => new Promise((r) => {
        const id = ++seq;
        pending.set(id, r);
        ws.send(JSON.stringify({ id, method, params }));
    });
    const evaluate = async (expression) => {
        const res = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
        if (res.result?.exceptionDetails) throw new Error(res.result.exceptionDetails.exception?.description ?? "page error");
        return res.result?.result?.value;
    };
    // Desktop is a 16:9 screen by default; DESKTOP=1440 checks the smaller laptop size.
    const desktop = process.env.DESKTOP === "1" ? { width: 1920, height: 1080 }
        : process.env.DESKTOP === "2560" ? { width: 2560, height: 1440 }
        : process.env.DESKTOP === "1440" ? { width: 1440, height: 900 } : null;
    await send("Emulation.setDeviceMetricsOverride", desktop
        ? { ...desktop, deviceScaleFactor: 1, mobile: false }
        : { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send("Page.enable");
    await send("Page.navigate", { url });
    await sleep(wait);
    const close = () => { ws.close(); proc.kill(); };
    return { send, evaluate, close };
}
