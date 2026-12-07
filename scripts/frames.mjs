// Captures a motion frame by frame on a slowed clock, to verify it as craft/polish.md asks.
// Works on any site and on signed-in pages: real mouse clicks, session cookies, warm-up visits
// (so a dev server has compiled and prefetched the target), clipped and scaled frames, one
// labelled contact sheet, and the page's own errors.
//
// usage: [DESKTOP=1] node frames.mjs <url> <out-prefix> [options]
//   --click <css>      real mouse click at the element's centre (scrolled into view)
//   --hover <css>      real mouse move onto the element. Headless Chromium matches (hover: none), so rules
//                      inside @media (hover: hover) never apply here: check those by forcing the style
//                      (CSS.forcePseudoState plus an injected copy of the rule without the media query)
//   --eval <js>        any trigger written in JS instead (runs in the page)
//   --init <js>        JS run before any page script on every visit: fixtures, e.g. wrap window.fetch to answer
//                      an API the dev mock lacks (an --eval patch comes too late once the app read a 404)
//   --rate 0.1         animation clock: 0.1 is ten times slower. Slows CSS and WAAPI only: a requestAnimationFrame
//                      canvas (three.js, 2D) keeps real time, so film it with --rate 1 --every 40 --count 25
//   --count 6          number of frames
//   --every 450        real ms between frames (at rate 0.1, 450 ms is 45 ms of animation)
//   --first <ms>       real ms before the first frame (default: --every)
//   --wait 3000        real ms after each navigation, before acting
//   --warm <a,b>       paths or URLs visited first, then <url> again (dev compile, prefetch, caches)
//   --cookies <jar>    Netscape cookie jar (curl -c) for the URL's host, set before any visit
//   --clip x,y,w,h     capture only this rectangle of the viewport (follows the scroll)
//   --scale 0.6        frame scale (keeps sheets small)
//   --format jpeg      png or jpeg
//   --sheet            also write <out-prefix>-sheet.jpg: frames stacked, each labelled with its animation time (needs magick)
//   --errors           print uncaught errors and console.error lines seen during the run
// Examples:
//   DESKTOP=1 node frames.mjs http://localhost:3000/ /tmp/menu --click "button[aria-expanded]" --sheet
//   DESKTOP=1 node frames.mjs http://127.0.0.1:3100/offres /tmp/morph --warm /offres/2 --cookies jar.txt \
//       --click 'a[href="/offres/2"]' --count 8 --scale 0.6 --format jpeg --sheet --errors
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { openPage, sleep } from "./cdp.mjs";

const [url, prefix, ...rest] = process.argv.slice(2);
if (!url || !prefix) {
    console.error("usage: [DESKTOP=1] node frames.mjs <url> <out-prefix> [--click css | --hover css | --eval js] [--rate 0.1] [--count 6] [--every 450] [--warm a,b] [--cookies jar] [--clip x,y,w,h] [--scale 1] [--format png] [--sheet] [--errors]");
    process.exit(2);
}
const FLAGS = new Set(["sheet", "errors"]);
const opt = { click: "", hover: "", eval: "", init: "", rate: "0.1", count: "6", every: "450", first: "", wait: "3000", warm: "", cookies: "", clip: "", scale: "1", format: "png", sheet: false, errors: false };
for (let i = 0; i < rest.length; i++) {
    const key = rest[i].replace(/^--/, "");
    if (!(key in opt)) throw new Error(`unknown option --${key}`);
    if (FLAGS.has(key)) opt[key] = true;
    else opt[key] = rest[++i];
}
if (!opt.click && !opt.hover && !opt.eval) throw new Error("give --click, --hover or --eval");

const target = new URL(url);
const resolve = (p) => new URL(p, target).href;
const page = await openPage("about:blank");
const { send, evaluate } = page;

try {
    if (opt.cookies) {
        for (const line of readFileSync(opt.cookies, "utf8").split("\n")) {
            const cols = line.replace(/^#HttpOnly_/, "").split("\t");
            if (cols.length !== 7) continue;
            await send("Network.setCookie", { name: cols[5], value: cols[6], domain: target.hostname, path: cols[2], httpOnly: line.startsWith("#HttpOnly_"), secure: cols[3] === "TRUE" });
        }
    }
    if (opt.errors) {
        // Installed before any page script, so hydration errors are caught too.
        await send("Page.addScriptToEvaluateOnNewDocument", {
            source: `window.__frameErrors=[];addEventListener("error",e=>__frameErrors.push(String(e.error?.stack||e.message)));addEventListener("unhandledrejection",e=>__frameErrors.push("unhandled: "+String(e.reason)));const ce=console.error;console.error=(...a)=>{__frameErrors.push(a.map(String).join(" ").slice(0,500));ce(...a)};`,
        });
    }
    if (opt.init) await send("Page.addScriptToEvaluateOnNewDocument", { source: opt.init });
    const visit = async (href) => {
        await send("Page.navigate", { url: href });
        await sleep(Number(opt.wait));
    };
    for (const p of opt.warm.split(",").filter(Boolean)) await visit(resolve(p));
    await visit(url);

    const centre = async (css) => {
        const box = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(css)}); if (!el) return null; el.scrollIntoView({ block: "center" }); const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
        if (!box) throw new Error(`no element matches ${css}`);
        return box;
    };
    // Positions are read at normal speed, then the clock slows just before the trigger.
    const point = opt.click ? await centre(opt.click) : opt.hover ? await centre(opt.hover) : null;
    await sleep(300);
    await send("Animation.enable");
    await send("Animation.setPlaybackRate", { playbackRate: Number(opt.rate) });
    if (point) {
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: point.x, y: point.y });
        if (opt.click) {
            for (const type of ["mousePressed", "mouseReleased"]) await send("Input.dispatchMouseEvent", { type, x: point.x, y: point.y, button: "left", clickCount: 1 });
        }
    } else {
        await evaluate(`void (${opt.eval})`);
    }

    const [x, y, width, height] = opt.clip ? opt.clip.split(",").map(Number) : [];
    const viewport = await evaluate("({ w: innerWidth, h: innerHeight })");
    const clip = { x: x ?? 0, y: y ?? 0, width: width ?? viewport.w, height: height ?? viewport.h, scale: Number(opt.scale) };
    const ext = opt.format === "jpeg" ? "jpg" : "png";
    const files = [];
    let elapsed = 0;
    for (let i = 0; i < Number(opt.count); i++) {
        const wait = i === 0 && opt.first ? Number(opt.first) : Number(opt.every);
        await sleep(wait);
        elapsed += wait;
        // The clip is in page coordinates: follow the scroll so it always frames the viewport.
        const scroll = await evaluate("({ x: scrollX, y: scrollY })");
        const shot = await send("Page.captureScreenshot", {
            format: opt.format,
            quality: opt.format === "jpeg" ? 75 : undefined,
            clip: { ...clip, x: clip.x + scroll.x, y: clip.y + scroll.y },
        });
        const file = `${prefix}-${i}.${ext}`;
        writeFileSync(file, Buffer.from(shot.result.data, "base64"));
        files.push({ file, t: Math.round(elapsed * Number(opt.rate)) });
    }
    await send("Animation.setPlaybackRate", { playbackRate: 1 });
    console.log(`${files.length} frames, ${Math.round(Number(opt.every) * Number(opt.rate))} ms of animation apart: ${files.map((f) => `${f.t}ms`).join(" ")}`);

    if (opt.sheet) {
        const args = ["montage", ...files.flatMap((f) => ["-label", `t = ${f.t} ms (animation time)`, f.file]), "-tile", "1x", "-geometry", "+0+6", "-pointsize", "16", `${prefix}-sheet.jpg`];
        try {
            execFileSync("magick", args, { stdio: "ignore" });
            console.log(`sheet: ${prefix}-sheet.jpg`);
        } catch {
            console.log("sheet skipped: magick (ImageMagick 7) not found or failed");
        }
    }
    if (opt.errors) {
        const errors = (await evaluate("window.__frameErrors ?? []")) ?? [];
        console.log(errors.length ? `page errors:\n${errors.join("\n")}` : "page errors: none");
    }
} finally {
    page.close();
}
