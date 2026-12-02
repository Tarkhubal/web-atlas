// Opens one page in headless Chromium over the DevTools protocol.
// Shared by frames.mjs and contrast.mjs. DESKTOP=1 gives 1920x1080 (16:9), DESKTOP=1440 gives 1440x900, else a 390x844 phone.
// Browser: $CHROME_BIN, else the system Chromium, else Playwright's headless shell. The shell
// (Chromium 131) never hydrates a Next 16 dev build, so a current system Chromium is preferred.
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Command and arguments for a headless browser listening on the given DevTools port. */
export function browserCommand(port) {
    const common = ["--no-sandbox", "--disable-gpu", "--hide-scrollbars", `--remote-debugging-port=${port}`];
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

export async function openPage(url) {
    const port = 9400 + Math.floor(Math.random() * 500);
    const [bin, args] = browserCommand(port);
    const proc = spawn(bin, args, { stdio: "ignore" });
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
        : process.env.DESKTOP === "1440" ? { width: 1440, height: 900 } : null;
    await send("Emulation.setDeviceMetricsOverride", desktop
        ? { ...desktop, deviceScaleFactor: 1, mobile: false }
        : { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send("Page.enable");
    await send("Page.navigate", { url });
    await sleep(2500);
    const close = () => { ws.close(); proc.kill(); };
    return { send, evaluate, close };
}
