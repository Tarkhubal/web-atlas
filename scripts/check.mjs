// Static checks on a site's source before review: banned characters, likely eyebrow labels,
// content hidden behind a base opacity 0, transition: all, heavy weights, vh heights, any types.
// usage: node check.mjs <src-dir>
// Exit 1 on an ERROR line. CHECK lines are heuristics: look at each one, they may be fine.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const dir = process.argv[2];
if (!dir) {
    console.error("usage: node check.mjs <src-dir>");
    process.exit(2);
}

const files = [];
const walk = (d) => {
    for (const name of readdirSync(d)) {
        if (name === "node_modules" || name.startsWith(".")) continue;
        const p = join(d, name);
        if (statSync(p).isDirectory()) walk(p);
        else if ([".ts", ".tsx", ".css", ".md", ".mdx", ".json"].includes(extname(p))) files.push(p);
    }
};
walk(dir);

let errors = 0;
const report = (level, file, line, msg) => {
    if (level === "ERROR") errors++;
    console.log(`${level} ${file}:${line} ${msg}`);
};
const lineOf = (text, index) => text.slice(0, index).split("\n").length;

const BANNED = Object.fromEntries([[0x2014, "em dash"], [0x2500, "box-drawing line"], [0xab, "opening guillemet"], [0xbb, "closing guillemet"]]
    .map(([code, label]) => [String.fromCodePoint(code), label]));

// Yields every CSS rule body with the stack of selectors and at-rules around it.
function* cssRules(text) {
    const stack = [];
    let start = 0;
    for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (c === "/" && text[i + 1] === "*") { i = text.indexOf("*/", i + 2) + 1; start = i + 1; continue; }
        if (c === "{") {
            const head = text.slice(start, i).split(/[;}]/).pop().trim();
            stack.push({ head, open: i });
            start = i + 1;
        } else if (c === "}") {
            const rule = stack.pop();
            if (rule) yield { heads: [...stack.map((s) => s.head), rule.head], body: text.slice(rule.open + 1, i), at: rule.open };
            start = i + 1;
        } else if (c === ";") start = i + 1;
    }
}

for (const file of files) {
    const text = readFileSync(file, "utf8");
    for (const [ch, label] of Object.entries(BANNED)) {
        for (let i = text.indexOf(ch); i !== -1; i = text.indexOf(ch, i + 1)) report("ERROR", file, lineOf(text, i), `${label} (U+${ch.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")})`);
    }
    if (extname(file) === ".css") {
        for (const { heads, body, at } of cssRules(text)) {
            const own = body.replace(/\{[^]*\}/g, "");
            const line = lineOf(text, at);
            const sel = heads.at(-1);
            const guarded = heads.some((h) => /^@(media|supports|keyframes|starting-style)|^(from|to|\d+%)/.test(h) || h.includes("view-transition"));
            if (/text-transform:\s*uppercase/.test(own) && parseFloat(own.match(/letter-spacing:\s*([^;]+)/)?.[1] ?? "0") > 0) report("CHECK", file, line, `${sel}: uppercase + tracking, is it an eyebrow label above a title?`);
            if (/(^|[;\s])opacity:\s*0(\.0+)?\s*(;|$)/.test(own) && !guarded) report("CHECK", file, line, `${sel}: base opacity 0 outside @media/@supports, is content hidden without JS or motion?`);
            if (/transition(-property)?:\s*all\b/.test(own)) report("ERROR", file, line, `${sel}: transition all, name the properties`);
            if (/font-weight:\s*[89]00/.test(own)) report("CHECK", file, line, `${sel}: weight 800-900, hierarchy should come from size and color`);
            if (/(min-)?height:\s*100vh/.test(own)) report("CHECK", file, line, `${sel}: 100vh, use 100svh`);
            // Seen on a built site: a light selection tint under light footer text made selected text vanish.
            if (sel.includes("::selection") && /background/.test(own) && !/(^|[;\s])color:/.test(own)) report("ERROR", file, line, `${sel}: background without color, selected text vanishes on dark sections`);
            if (/font-family:[^;]*mono/i.test(own) && !/code|pre|kbd|samp/.test(sel)) report("CHECK", file, line, `${sel}: monospace outside code, metadata takes the body face with tabular-nums`);
        }
    }
    const bannedFont = /\.(tsx?|css)$/.test(file) ? text.match(/Instrument[_ ]Serif/) : null;
    if (bannedFont) report("ERROR", file, lineOf(text, bannedFont.index), "Instrument Serif is banned, pick another serif");
    if (/\.tsx?$/.test(file)) {
        const mono = text.match(/import\s*\{[^}]*\b(\w+_Mono)\b[^}]*\}\s*from\s*["']next\/font/);
        if (mono) report("CHECK", file, lineOf(text, mono.index), `${mono[1]} loaded: a mono face only for code or a terminal world, never for metadata`);
        const a11y = [
            [/tabIndex=\{?["']?[1-9]/g, "ERROR", "positive tabIndex breaks the focus order"],
            [/maximumScale:\s*1\b|userScalable:\s*false|user-scalable=no/g, "ERROR", "zoom blocked (WCAG 1.4.4)"],
            [/<(div|span|img)\b[^>]*\bonClick=/g, "CHECK", "onClick on a non-interactive element, use a button or a link"],
            [/>\s*(en savoir plus|cliquez ici|lire la suite|learn more|read more|click here)\s*</gi, "CHECK", "link text that makes no sense alone, name the destination (WCAG 2.4.4)"],
        ];
        for (const [re, level, msg] of a11y) {
            for (let m = re.exec(text); m; m = re.exec(text)) report(level, file, lineOf(text, m.index), msg);
        }
        // Seen on a built site: "commune : une coque" wrapped before the colon, so a line started with ": une".
        const frenchColon = /["`>][^"`<>\n]*\p{L} [:;] [^"`<>\n]*\p{L}[^"`<>\n]*["`<]/gu;
        for (let m = frenchColon.exec(text); m; m = frenchColon.exec(text)) report("CHECK", file, lineOf(text, m.index), "plain space before : or ; in French copy, use U+00A0 so the line never starts with the sign");
        const re = /(:\s*any\b|\bas\s+any\b|<any>)/g;
        for (let m = re.exec(text); m; m = re.exec(text)) {
            // prose in a comment ("the shared root: any folder") is not a type
            const lineStart = text.lastIndexOf("\n", m.index) + 1;
            const before = text.slice(lineStart, m.index);
            if (before.includes("//") || /^\s*\*/.test(before)) continue;
            report("ERROR", file, lineOf(text, m.index), "any type");
        }
    }
}

// 16:9 rule (user, 2026-12-03: "force ... à utiliser le 16:9"): the page frame fills a wide screen and scales past 1920.
for (const file of files.filter((f) => extname(f) === ".css")) {
    const text = readFileSync(file, "utf8");
    const re = /--(page-max|max|container|frame)[\w-]*:\s*(\d+(?:\.\d+)?)(px|rem)/g;
    for (let m = re.exec(text); m; m = re.exec(text)) {
        const px = Number(m[2]) * (m[3] === "rem" ? 16 : 1);
        if (px >= 900 && px < 1600) report("ERROR", file, lineOf(text, m.index), `--${m[1]} ${m[2]}${m[3]}: page frame under 1600 px leaves empty bands on a 16:9 screen`);
        else if (px >= 1600 && m[3] === "px") report("ERROR", file, lineOf(text, m.index), `--${m[1]} in px: set it in rem so it grows with the root past 1920`);
    }
}
const rootCss = files.filter((f) => /globals?\.css$/.test(f)).map((f) => readFileSync(f, "utf8")).join("\n");
if (rootCss && !/(html|:root)\s*\{[^}]*font-size:\s*(max|clamp)\([^;]*vw/.test(rootCss)) {
    report("ERROR", files.find((f) => /globals?\.css$/.test(f)), 1, "no fluid root size: add `html { font-size: max(100%, 100vw / 120) }` so a 2560x1440 screen shows the 1920 layout scaled, not empty bands");
}

// Whole-project check: without reserved scrollbar room, centred pages jump sideways between short and long pages.
const globals = files.filter((f) => /globals?\.css$/.test(f));
if (globals.length && !globals.some((f) => /scrollbar-gutter:\s*stable/.test(readFileSync(f, "utf8")))) {
    report("CHECK", globals[0], 1, "no `scrollbar-gutter: stable` on html: the header shifts between short and long pages");
}

console.log(`${files.length} files checked, ${errors} errors`);
process.exitCode = errors ? 1 : 0;
