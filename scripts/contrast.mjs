// Measures text contrast on a rendered page (WCAG 2: 4.5:1, or 3:1 for large text).
// usage: [DESKTOP=1] node contrast.mjs <url> [--eval <js run before measuring, e.g. a theme switch>]
// Exit 1 when a text fails. Text over an image or gradient is listed apart: check it by eye.
// shortcut: backgrounds come from ancestors only; an absolutely placed sibling behind the text is
// missed, and element opacity is ignored. Check overlays by eye.
import { openPage, sleep } from "./cdp.mjs";

const [url, flag, js] = process.argv.slice(2);
if (!url) {
    console.error("usage: node contrast.mjs <url> [--eval <js>]");
    process.exit(2);
}

const measure = String.raw`(() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    const ctx = cv.getContext("2d", { willReadFrequently: true });
    const rgba = (c) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = "#000";
        ctx.fillStyle = c;
        ctx.fillRect(0, 0, 1, 1);
        const d = ctx.getImageData(0, 0, 1, 1).data;
        return [d[0], d[1], d[2], d[3] / 255];
    };
    const over = (top, under) => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1);
    const lum = (c) => {
        const [r, g, b] = c.slice(0, 3).map((v) => {
            v /= 255;
            return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a, b) => {
        const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
        return (hi + 0.05) / (lo + 0.05);
    };
    const name = (el) => el.tagName.toLowerCase() + (el.classList.length ? "." + [...el.classList].join(".") : "");
    const seen = new Set();
    const fails = [];
    const onImage = [];
    let checked = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
        const el = walker.currentNode.parentElement;
        if (!el || seen.has(el) || !walker.currentNode.textContent.trim()) continue;
        seen.add(el);
        const st = getComputedStyle(el);
        if (st.visibility === "hidden" || el.getClientRects().length === 0) continue;
        if (el.closest("[aria-hidden='true'], svg, script, style, noscript")) continue;
        const layers = [];
        let image = false;
        for (let n = el; n; n = n.parentElement) {
            const s = getComputedStyle(n);
            if (s.backgroundImage !== "none") image = true;
            const bg = rgba(s.backgroundColor);
            if (bg[3] > 0) layers.push(bg);
            if (bg[3] === 1) break;
        }
        let bg = [255, 255, 255, 1];
        for (let i = layers.length - 1; i >= 0; i--) bg = over(layers[i], bg);
        const fg = over(rgba(st.color), bg);
        const size = parseFloat(st.fontSize);
        const large = size >= 24 || (size >= 18.66 && Number(st.fontWeight) >= 700);
        const need = large ? 3 : 4.5;
        const r = ratio(fg, bg);
        checked++;
        const row = { el: name(el), text: el.textContent.trim().slice(0, 40), ratio: Math.round(r * 100) / 100, need, color: st.color };
        if (image) onImage.push(row);
        else if (r < need) fails.push(row);
    }
    return { checked, fails, onImage };
})()`;

const page = await openPage(url);
try {
    await page.evaluate(`void (document.head.append(Object.assign(document.createElement("style"), { textContent: "*, *::before, *::after { transition: none !important; }" })))`);
    if (flag === "--eval" && js) {
        await page.evaluate(`void (${js})`);
        await sleep(600);
    }
    const { checked, fails, onImage } = await page.evaluate(measure);
    console.log(`${checked} text elements checked, ${fails.length} below the minimum`);
    for (const f of fails) console.log(`FAIL ${f.ratio}:1 (needs ${f.need}) ${f.el} "${f.text}" ${f.color}`);
    for (const f of onImage) console.log(`BY EYE (on image or gradient) ${f.ratio}:1 ${f.el} "${f.text}"`);
    process.exitCode = fails.length ? 1 : 0;
} finally {
    page.close();
}
