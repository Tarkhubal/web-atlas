// Reads the design decisions of a live site from its rendered page: type, color, media, motion.
// usage: [DESKTOP=1] node dissect.mjs <url>
// Prints facts to compare against, not a verdict. Pair it with shot.mjs screenshots.
import { openPage, sleep } from "./cdp.mjs";

const url = process.argv[2];
if (!url) {
    console.error("usage: node dissect.mjs <url>");
    process.exit(2);
}

const probe = String.raw`(() => {
    const vw = innerWidth, vh = innerHeight;
    const weigh = (map, key, w) => map.set(key, (map.get(key) ?? 0) + w);
    const top = (map, n) => [...map].sort((a, b) => b[1] - a[1]).slice(0, n);
    const fonts = new Map(), sizes = new Map(), ink = new Map(), paper = new Map();
    const seen = new Set();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        const len = walker.currentNode.textContent.trim().length;
        if (!el || !len || seen.has(el) || !el.getClientRects().length) continue;
        seen.add(el);
        const s = getComputedStyle(el);
        weigh(fonts, s.fontFamily.split(",")[0].replace(/["']/g, "").trim() + " " + s.fontWeight, len);
        weigh(sizes, Math.round(parseFloat(s.fontSize)), len);
        weigh(ink, s.color, len);
    }
    for (const el of document.querySelectorAll("body *")) {
        const s = getComputedStyle(el);
        if (s.backgroundColor === "rgba(0, 0, 0, 0)") continue;
        const r = el.getBoundingClientRect();
        weigh(paper, s.backgroundColor, Math.round(r.width * r.height / 1000));
    }
    const bodySize = top(sizes, 1)[0]?.[0] ?? 16;
    const maxSize = Math.max(...sizes.keys());
    let mediaFirst = 0;
    const media = [...document.querySelectorAll("img, picture, video, canvas, svg")];
    for (const m of media) {
        const r = m.getBoundingClientRect();
        const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
        const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
        if (r.width > 40) mediaFirst += w * h;
    }
    const h1 = document.querySelector("h1");
    const libs = [
        window.gsap && "gsap", window.ScrollTrigger && "ScrollTrigger", (window.Lenis || document.documentElement.classList.contains("lenis")) && "lenis",
        document.querySelector("[data-scroll-container]") && "locomotive-scroll", document.querySelector("[data-barba]") && "barba",
        window.THREE && "three", window.Swiper && "swiper", document.querySelector("[data-framer-name], [data-framer-component-type]") && "framer site",
        document.querySelector("#__next, [data-nextjs-scroll-focus-boundary]") && "next.js", document.querySelector("[data-wf-page]") && "webflow",
        [...document.querySelectorAll("canvas")].some((c) => { try { return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } }) && "webgl canvas",
    ].filter(Boolean);
    return {
        title: document.title,
        h1: h1 ? h1.textContent.trim().replace(/\s+/g, " ").slice(0, 90) + " | " + getComputedStyle(h1).fontSize : "(no h1)",
        pageScreens: Math.round(document.documentElement.scrollHeight / vh * 10) / 10,
        fonts: top(fonts, 5).map(([f, n]) => f + " (" + n + " chars)"),
        sizes: top(sizes, 8).map(([s]) => s).sort((a, b) => a - b),
        scale: "largest " + maxSize + "px / body " + bodySize + "px = " + (Math.round(maxSize / bodySize * 10) / 10) + "x",
        textColors: top(ink, 4).map(([c]) => c),
        surfaces: top(paper, 4).map(([c]) => c),
        media: media.length + " media elements, first screen " + Math.round(mediaFirst / (vw * vh) * 100) + "% covered (overlaps count twice)",
        sections: document.querySelectorAll("section, h2").length + " sections or h2",
        animationsRunning: document.getAnimations().length,
        libs,
    };
})()`;

const page = await openPage(url);
try {
    const first = await page.evaluate(probe);
    // Scroll through once so scroll-triggered motion registers, then count again.
    await page.evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight / 2) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); } scrollTo(0, 0); })()`);
    await sleep(500);
    const after = await page.evaluate("document.getAnimations().length");
    for (const [k, v] of Object.entries(first)) console.log(`${k}: ${Array.isArray(v) ? v.join(", ") : v}`);
    console.log(`animationsAfterScroll: ${after}`);
} finally {
    page.close();
}
