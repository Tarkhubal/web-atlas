// Lists the elements that stick out of the viewport sideways (the cause of a horizontal page scroll).
// usage: [DESKTOP=1] node overflow.mjs <url> [--clipped] [--eval "<js run before the scan>"]
// --clipped also lists content cut off by an overflow: hidden parent (text that ends mid-word at the edge).
// Prints the document scroll width, then the outermost overflowing elements with their selector,
// right edge and computed width source, so the culprit (a fixed width, a long word, a min-width) shows.
import { openPage, sleep } from "./cdp.mjs";

const args = process.argv.slice(2);
const url = args[0];
const evalIndex = args.indexOf("--eval");
const pre = evalIndex >= 0 ? args[evalIndex + 1] : "";
if (!url) {
    console.error("usage: node overflow.mjs <url> [--eval js]");
    process.exit(2);
}

const page = await openPage(url);
if (pre) {
    await page.evaluate(pre);
    await sleep(800);
}
const report = await page.evaluate(`(() => {
    const showClipped = ${args.includes("--clipped")};
    const vw = document.documentElement.clientWidth;
    const label = (el) => {
        let s = el.tagName.toLowerCase();
        if (el.id) s += "#" + el.id;
        const cls = [...el.classList].slice(0, 2).join(".");
        if (cls) s += "." + cls;
        return s;
    };
    const clipped = (el) => {
        for (let p = el.parentElement; p; p = p.parentElement) {
            const o = getComputedStyle(p);
            if (/(hidden|clip|auto|scroll)/.test(o.overflowX) && p !== document.body && p !== document.documentElement) return true;
        }
        return false;
    };
    const hits = [];
    for (const el of document.querySelectorAll("body *")) {
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.right <= vw + 1 || (!showClipped && clipped(el))) continue;
        const parent = el.parentElement;
        const pr = parent ? parent.getBoundingClientRect() : null;
        if (pr && pr.right > vw + 1 && (showClipped || !clipped(parent))) continue;
        const cs = getComputedStyle(el);
        hits.push({
            el: label(el),
            right: Math.round(r.right),
            width: Math.round(r.width),
            minWidth: cs.minWidth,
            whiteSpace: cs.whiteSpace,
            text: (el.textContent || "").trim().slice(0, 50),
        });
    }
    return { vw, scrollWidth: document.documentElement.scrollWidth, hits: hits.slice(0, 25) };
})()`);
page.close();
console.log(`viewport ${report.vw}px, document ${report.scrollWidth}px`);
for (const h of report.hits) {
    console.log(`${h.el}  right=${h.right} width=${h.width} min-width=${h.minWidth} white-space=${h.whiteSpace}  "${h.text}"`);
}
