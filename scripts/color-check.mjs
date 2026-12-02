// OKLCH, APCA, WCAG and colour-blind numbers for a palette, in plain node (no packages).
// usage: node color-check.mjs '#0B1026' 'oklch(0.85 0.05 250)' ...   every pair: hue gap, dL, dE, Lc, ratio, dE deutan/protan
//        node color-check.mjs --dom dom.json                         areas, text pairs against their floors, control edges
// A colour is #hex or oklch(L C H); the first one of a pair is the text, the second the surface.
// dom.json comes from dom-colors.js. Floors: body Lc 75 (60 least), large 60 (45), under 12px +15, control edges 30.
// shortcut: gamut check is plain sRGB clipping, text size is the CSS size from the page, APCA is the 0.98G-4g formula.
import { readFileSync } from "node:fs";

const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const gam = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const clamp = (v) => Math.min(1, Math.max(0, v));

/** Linear sRGB [r, g, b] (0-1) to OKLab [L, a, b]. */
function toLab([r, g, b]) {
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
        0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
        1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
        0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
}

/** OKLab to linear sRGB, unclamped. */
function fromLab([L, a, b]) {
    const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    return [
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
    ];
}

function parse(text) {
    const t = text.trim();
    const ok = t.match(/^oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)/i);
    if (ok) {
        const [L, C, H] = ok.slice(1).map(Number);
        const rad = (H * Math.PI) / 180;
        return { lin: fromLab([L, C * Math.cos(rad), C * Math.sin(rad)]) };
    }
    const h = t.replace("#", "");
    if (!/^[0-9a-f]{6}$/i.test(h)) throw new Error(`cannot read colour: ${text}`);
    return { lin: [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255)) };
}

function describe(text) {
    const { lin: rgb } = parse(text);
    const gamut = rgb.every((v) => v > -0.0005 && v < 1.0005);
    const clipped = rgb.map(clamp);
    const [L, a, b] = toLab(clipped);
    const C = Math.hypot(a, b);
    const H = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
    const hex = "#" + clipped.map((v) => Math.round(gam(v) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
    return { text, lin: clipped, lab: [L, a, b], L, C, H, hex, gamut };
}

const luma = (c) => 0.2126 * c.lin[0] + 0.7152 * c.lin[1] + 0.0722 * c.lin[2];
const wcag = (fg, bg) => {
    const [x, y] = [luma(fg), luma(bg)];
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

/** APCA 0.98G-4g lightness contrast of text on a surface; negative for light text on dark. */
function apca(fg, bg) {
    const y = (c) => {
        const [r, g, b] = c.lin.map((u) => gam(u) ** 2.4);
        const Y = 0.2126729 * r + 0.7151522 * g + 0.072175 * b;
        return Y < 0.022 ? Y + (0.022 - Y) ** 1.414 : Y;
    };
    const [yt, yb] = [y(fg), y(bg)];
    if (Math.abs(yb - yt) < 0.0005) return 0;
    if (yb > yt) {
        const s = (yb ** 0.56 - yt ** 0.57) * 1.14;
        return s < 0.1 ? 0 : (s - 0.027) * 100;
    }
    const s = (yb ** 0.65 - yt ** 0.62) * 1.14;
    return s > -0.1 ? 0 : (s + 0.027) * 100;
}

const CVD = {
    deutan: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
    protan: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
};
const simulate = (c, m) => ({ lin: m.map((row) => clamp(row[0] * c.lin[0] + row[1] * c.lin[1] + row[2] * c.lin[2])) });
const dE = (x, y) => Math.hypot(...toLab(x.lin).map((v, i) => v - toLab(y.lin)[i]));
const fix = (n, d = 2) => (n >= 0 ? " " : "") + n.toFixed(d);

function pairs(list) {
    console.log("colour                          hex      L      C      H   gamut");
    for (const c of list) {
        console.log(`${c.text.padEnd(30)}  ${c.hex}  ${c.L.toFixed(3)}  ${c.C.toFixed(3)}  ${c.H.toFixed(0).padStart(3)}   ${c.gamut ? "in" : "CLIPPED"}`);
    }
    console.log("\ntext -> surface           hueGap    dL    dE   Lc  ratio  dE-deutan dE-protan");
    for (const a of list) {
        for (const b of list) {
            if (a === b) continue;
            const gap = Math.abs(a.H - b.H);
            const name = `${a.hex} -> ${b.hex}`;
            const cvd = Object.values(CVD).map((m) => dE(simulate(a, m), simulate(b, m)).toFixed(3).padStart(9));
            console.log(`${name.padEnd(22)}  ${Math.min(gap, 360 - gap).toFixed(0).padStart(7)}  ${fix(Math.abs(a.L - b.L))}  ${dE(a, b).toFixed(2)}  ${fix(apca(a, b), 0)}  ${wcag(a, b).toFixed(2).padStart(5)} ${cvd.join(" ")}`);
        }
    }
}

function dom(file) {
    const d = JSON.parse(readFileSync(file, "utf8"));
    console.log(`${d.url}  ${d.viewport.join("x")}${d.root ? "  root " + d.root : ""}\n\nareas (share of the visible box)`);
    for (const a of d.areas.slice(0, 12)) {
        const c = a.color.startsWith("#") ? describe(a.color) : null;
        console.log(`  ${String(a.share).padStart(5)}%  ${a.color.padEnd(9)} ${c ? `L ${c.L.toFixed(2)} C ${c.C.toFixed(3)} H ${c.H.toFixed(0)}` : ""}`);
    }
    console.log("\ntexts (Lc is signed: negative is light on dark)");
    let bad = 0;
    for (const t of d.texts) {
        if (t.overImage) { console.log(`  BY EYE  ${t.text} on image/gradient  "${t.sample}"`); continue; }
        const lc = apca(describe(t.text), describe(t.bg));
        const ratio = wcag(describe(t.text), describe(t.bg));
        const large = t.size >= 24 || (t.size >= 18.7 && t.weight >= 700);
        const floor = (large ? 45 : 60) + (t.size < 12 ? 15 : 0);
        const flag = Math.abs(lc) < floor ? "FAIL" : Math.abs(lc) < floor + 15 && !large ? "LOW " : "ok  ";
        if (flag === "FAIL") bad++;
        console.log(`  ${flag} Lc ${fix(lc, 0)} (min ${floor})  ${ratio.toFixed(2)}:1  ${t.size}px/${t.weight}  ${t.text} on ${t.bg}  x${t.count} "${t.sample}"`);
    }
    console.log("\ncontrols (edge against its surround, floor Lc 30)");
    for (const c of d.controls) {
        for (const [k, v] of [["fill", c.fill], ["border", c.border]]) {
            if (!v) continue;
            const lc = apca(describe(v), describe(c.parent));
            console.log(`  ${Math.abs(lc) < 30 ? "LOW " : "ok  "} ${k} ${v} on ${c.parent} Lc ${fix(lc, 0)}  ${c.tag} "${c.sample}"`);
        }
    }
    process.exitCode = bad ? 1 : 0;
}

const args = process.argv.slice(2);
if (args[0] === "--dom" && args[1]) dom(args[1]);
else if (args.length >= 2) pairs(args.map(describe));
else {
    console.error("usage: node color-check.mjs <colour> <colour> ... | --dom dom.json");
    process.exit(2);
}
