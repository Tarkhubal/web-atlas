// Measures how a page loads and how smoothly it runs: Web Vitals, weight, frame times per section
// and while scrolling, long tasks, and the GPU time of every WebGL canvas.
// Run it on a production build: a dev server measures the dev server.
//
// usage: [GPU=1|intel] [DESKTOP=1|1440|2560] node perf.mjs <url> [options]
//   --cpu 4            slows the main thread that many times (phone runs: 4 is a mid-range phone, 6 a low-end one)
//   --net              slow 4G for the load part (1.6 Mbit/s, 150 ms round trip)
//   --at "#a,#b"       places to stop at and watch; default: the top of the page only
//   --seconds 2.5      how long each place is watched
//   --scroller <css>   element that scrolls, when it is not the document
//   --settle 1500      ms left to a section before it is watched
//   --profile          names the functions that take the main thread while loading (self time, 15 heaviest)
//   --json <file>      also write the raw numbers
//
// GPU=1 uses the real graphics card, GPU=intel the integrated chip: without it WebGL runs in software or not at all, and its numbers mean nothing.
// Headless holds 30 fps, given on the first line as the pace of an empty page: look for late frames (p95, worst), not for 60.
// PACE=free removes the hold and shows the headroom, but floods the card: do not judge a canvas with it.
// The CPU can be slowed, the GPU cannot: judge a canvas on its GPU ms and on the card named in the report.
import { writeFileSync } from "node:fs";
import { openPage, sleep } from "./cdp.mjs";

const args = process.argv.slice(2);
const url = args[0];
if (!url || url.startsWith("--")) {
    console.error("usage: node perf.mjs <url> [--cpu 4] [--net] [--at sel,sel] [--seconds n] [--scroller css] [--settle ms] [--json file]");
    process.exit(2);
}
const opt = (name, fallback) => {
    const i = args.indexOf(`--${name}`);
    return i < 0 ? fallback : args[i + 1];
};
const seconds = Number(opt("seconds", 2.5));
const settle = Number(opt("settle", 1500));
const cpu = Number(opt("cpu", 1));
const places = opt("at", "").split(",").map((s) => s.trim()).filter(Boolean);

// Runs before any page script.
const probe = `(() => {
    const P = window.__perf = { lcp: 0, lcpEl: '', cls: 0, shifts: [], long: [], gpu: new Map(), card: '' };
    const name = (n) => n ? n.nodeName.toLowerCase() + (n.id ? '#' + n.id : '') + ' ' + (n.textContent || '').trim().slice(0, 30) : '?';
    const watch = (type, fn) => { try { new PerformanceObserver((l) => l.getEntries().forEach(fn)).observe({ type, buffered: true }); } catch {} };
    watch('largest-contentful-paint', (e) => { P.lcp = e.startTime; P.lcpEl = name(e.element); });
    watch('layout-shift', (e) => { if (!e.hadRecentInput) { P.cls += e.value; P.shifts.push(e.value.toFixed(3) + ' ' + name(e.sources?.[0]?.node)); } });
    watch('longtask', (e) => P.long.push([e.startTime, e.duration]));

    const get = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
        const gl = get.call(this, kind, ...rest);
        if (!gl || !/webgl/.test(kind) || P.gpu.has(this)) return gl;
        const two = kind === 'webgl2';
        const ext = gl.getExtension(two ? 'EXT_disjoint_timer_query_webgl2' : 'EXT_disjoint_timer_query');
        const info = gl.getExtension('WEBGL_debug_renderer_info');
        if (info) P.card = gl.getParameter(info.UNMASKED_RENDERER_WEBGL);
        const rec = { frames: 0, draws: 0, ns: 0, timed: 0, open: [], last: -1, timer: Boolean(ext), first: 0 };
        P.gpu.set(this, rec);
        const make = () => two ? gl.createQuery() : ext.createQueryEXT();
        const begin = (q) => two ? gl.beginQuery(ext.TIME_ELAPSED_EXT, q) : ext.beginQueryEXT(ext.TIME_ELAPSED_EXT, q);
        const end = () => two ? gl.endQuery(ext.TIME_ELAPSED_EXT) : ext.endQueryEXT(ext.TIME_ELAPSED_EXT);
        const read = (q, what) => two ? gl.getQueryParameter(q, gl[what]) : ext.getQueryObjectEXT(q, ext[what + '_EXT']);
        const free = (q) => two ? gl.deleteQuery(q) : ext.deleteQueryEXT(q);
        const collect = () => {
            while (rec.open.length && read(rec.open[0], 'QUERY_RESULT_AVAILABLE')) {
                const q = rec.open.shift();
                if (!gl.getParameter(ext.GPU_DISJOINT_EXT)) { rec.ns += read(q, 'QUERY_RESULT'); rec.timed++; }
                free(q);
            }
        };
        for (const fn of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
            const draw = gl[fn];
            if (!draw) continue;
            gl[fn] = function (...a) {
                const now = document.timeline.currentTime;
                if (now !== rec.last) { rec.frames++; rec.last = now; if (ext) collect(); }
                rec.draws++;
                rec.first ||= performance.now();
                // one timer at a time: leave the page's own alone
                const busy = ext && (two ? gl.getQuery(ext.TIME_ELAPSED_EXT, gl.CURRENT_QUERY) : ext.getQueryEXT(ext.TIME_ELAPSED_EXT, ext.CURRENT_QUERY_EXT));
                if (!ext || busy || rec.open.length > 400) return draw.apply(gl, a);
                const q = make();
                begin(q);
                draw.apply(gl, a);
                end();
                rec.open.push(q);
            };
        }
        return gl;
    };

    // Frame times over ms; each canvas is counted over the same stretch.
    P.watch = (ms, step) => new Promise((done) => {
        const from = performance.now();
        for (const r of P.gpu.values()) { r.frames = r.draws = r.ns = r.timed = 0; }
        const times = [];
        let last = 0;
        const tick = (now) => {
            if (last) times.push(now - last);
            last = now;
            const gone = performance.now() - from;
            step?.(Math.min(1, gone / ms));
            if (gone < ms) return requestAnimationFrame(tick);
            const sorted = [...times].sort((a, b) => a - b);
            const at = (q) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * q))] ?? 0;
            const total = times.reduce((a, b) => a + b, 0);
            done({
                fps: times.length / total * 1000, median: at(.5), p95: at(.95), worst: sorted.at(-1) ?? 0,
                long: P.long.filter(([start, d]) => start + d > from).map(([, d]) => Math.round(d)),
                canvases: [...P.gpu].filter(([, r]) => r.frames).map(([c, r]) => ({
                    where: (c.closest('[id]')?.id || c.parentElement?.className || 'canvas').toString().slice(0, 28), size: c.width + 'x' + c.height, first: r.first,
                    fps: r.frames / total * 1000, draws: r.draws / r.frames,
                    gpuMs: r.timer && r.timed ? r.ns / 1e6 / r.timed * (r.draws / r.frames) : null,
                })),
            });
        };
        requestAnimationFrame(tick);
    });
    P.scroller = () => ${opt("scroller", "") ? `document.querySelector(${JSON.stringify(opt("scroller"))})` : "document.scrollingElement"};
})()`;

const page = await openPage("about:blank", { wait: 300 });
const report = { url, cpu };
try {
    await page.send("Page.addScriptToEvaluateOnNewDocument", { source: probe });
    const pace = await page.evaluate("new Promise((r) => { let n = 0, t0; const f = (t) => { t0 ??= t; t - t0 > 1000 ? r(n / (t - t0) * 1000) : (n++, requestAnimationFrame(f)); }; requestAnimationFrame(f); })");
    if (args.includes("--net")) {
        await page.send("Network.enable");
        await page.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 204800, uploadThroughput: 96000 });
    }
    if (cpu > 1) await page.send("Emulation.setCPUThrottlingRate", { rate: cpu });
    const profile = args.includes("--profile");
    if (profile) {
        await page.send("Profiler.enable");
        await page.send("Profiler.setSamplingInterval", { interval: 500 });
        await page.send("Profiler.start");
    }
    await page.send("Page.navigate", { url });
    await sleep(args.includes("--net") ? 9000 : 4500);

    if (profile) {
        const { result: { profile: p } } = await page.send("Profiler.stop");
        const nodes = new Map(p.nodes.map((n) => [n.id, n]));
        const self = new Map();
        p.samples.forEach((id, i) => {
            const { functionName, url: file, lineNumber, columnNumber } = nodes.get(id).callFrame;
            if (/^\((idle|program|root)\)$/.test(functionName)) return;
            const key = `${functionName || "(anonymous)"} ${file.split("/").pop()}:${lineNumber + 1}:${columnNumber + 1}`;
            self.set(key, (self.get(key) ?? 0) + (p.timeDeltas[i] ?? 0) / 1000);
        });
        report.profile = [...self].sort((a, b) => b[1] - a[1]).slice(0, 15);
    }

    report.load = await page.evaluate(`(() => {
        const P = window.__perf, nav = performance.getEntriesByType('navigation')[0];
        const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? 0;
        const kinds = {};
        for (const r of [nav, ...performance.getEntriesByType('resource')]) {
            const kind = r === nav ? 'html' : (r.name.split('?')[0].match(/\\.(js|css|woff2?|webp|avif|png|jpe?g|svg)$/)?.[1] ?? 'other');
            kinds[kind] = (kinds[kind] ?? 0) + r.transferSize / 1024;
        }
        return { ttfb: nav.responseStart, fcp, lcp: P.lcp, lcpEl: P.lcpEl, cls: P.cls, shifts: P.shifts.slice(0, 5),
            tbt: P.long.reduce((a, [, d]) => a + Math.max(0, d - 50), 0), longest: Math.max(0, ...P.long.map(([, d]) => d)), kinds };
    })()`);
    if (args.includes("--net")) await page.send("Network.emulateNetworkConditions", { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });

    report.places = [];
    for (const place of ["top", ...places]) {
        const found = await page.evaluate(`(() => {
            const s = window.__perf.scroller(), e = ${place === "top" ? "null" : `document.querySelector(${JSON.stringify(place)})`};
            if (${place !== "top"} && !e) return false;
            s.style.scrollBehavior = 'auto';
            s.scrollTo(0, e ? s.scrollTop + e.getBoundingClientRect().top - 90 : 0);
            return true;
        })()`);
        if (!found) { console.error(`not on the page: ${place}`); continue; }
        await sleep(settle);
        report.places.push({ place, ...await page.evaluate(`window.__perf.watch(${seconds * 1000})`) });
    }
    await page.evaluate("window.__perf.scroller().scrollTo(0, 0)");
    await sleep(500);
    // a steady read of the whole page: about one screen per second
    report.scroll = await page.evaluate(`(() => {
        const s = window.__perf.scroller(), end = s.scrollHeight - s.clientHeight;
        return window.__perf.watch(Math.min(12000, Math.max(2000, end / s.clientHeight * 1000)), (p) => s.scrollTo(0, end * p));
    })()`);
    report.cls = await page.evaluate("window.__perf.cls");
    report.card = await page.evaluate("window.__perf.card");
    report.pace = pace;
} finally {
    page.close();
}

const ms = (n) => `${Math.round(n)} ms`;
const l = report.load;
console.log(`empty page ${report.pace.toFixed(0)} fps, CPU slowed ${cpu}x, card: ${report.card || "no WebGL"}`);
console.log(`load: TTFB ${ms(l.ttfb)}, FCP ${ms(l.fcp)}, LCP ${ms(l.lcp)} (${l.lcpEl}), CLS ${l.cls.toFixed(3)}, blocking ${ms(l.tbt)}, longest task ${ms(l.longest)}`);
if (l.shifts.length) console.log(`shifts: ${l.shifts.join(" | ")}`);
const kinds = Object.entries(l.kinds).sort((a, b) => b[1] - a[1]);
console.log(`weight: ${Math.round(kinds.reduce((a, [, k]) => a + k, 0))} KB (${kinds.map(([k, v]) => `${k} ${Math.round(v)}`).join(", ")})`);
for (const [name, time] of report.profile ?? []) console.log(`    ${ms(time).padStart(8)}  ${name}`);
for (const p of [...report.places, { place: "scroll", ...report.scroll }]) {
    console.log(`${p.place.padEnd(16)} ${p.fps.toFixed(0).padStart(3)} fps, median ${p.median.toFixed(1)}, p95 ${p.p95.toFixed(1)}, worst ${ms(p.worst)}${p.long.length ? `, long tasks ${p.long.join(" ")}` : ""}`);
    for (const c of p.canvases) console.log(`    ${c.where} ${c.size}: ${c.fps.toFixed(0)} fps, ${c.draws.toFixed(0)} draws, first drawn at ${ms(c.first)}, GPU ${c.gpuMs === null ? "not timed" : `${c.gpuMs.toFixed(2)} ms`}`);
}
console.log(`CLS after the scroll: ${report.cls.toFixed(3)}`);
const json = opt("json", "");
if (json) writeFileSync(json, JSON.stringify(report, null, 4));
process.exit(0);
