// Lists awwwards entries for a search word with the address of each real site.
// usage: node awwwards.mjs <word, e.g. bakery> [count=8]
// Output: one line per entry, "<awwwards page> <site url>". Open the site, not the awwwards page.
const [query, countArg] = process.argv.slice(2);
if (!query) {
    console.error("usage: node awwwards.mjs <word> [count]");
    process.exit(2);
}
const count = Number(countArg ?? 8);
const UA = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36";
const get = async (url) => (await fetch(url, { headers: { "user-agent": UA } })).text();

const SKIP = /awwwards|google|facebook|twitter|instagram|linkedin|schema\.org|w3\.org|cloudflare|youtube|pinterest|vimeo|gstatic|jsdelivr|unpkg|typekit|hotjar|doubleclick|apple\.com|x\.com|behance|dribbble|tiktok|cdn/i;

const list = await get(`https://www.awwwards.com/websites/?text=${encodeURIComponent(query)}`);
const slugs = [...new Set([...list.matchAll(/href="\/sites\/([a-z0-9-]+)"/g)].map((m) => m[1]))].slice(0, count);
if (!slugs.length) console.log("no entry: try a broader word, or https://www.awwwards.com/websites/<category>/");
for (const slug of slugs) {
    const page = await get(`https://www.awwwards.com/sites/${slug}`);
    // The real site is the external address the entry page repeats most.
    const tally = new Map();
    for (const m of page.matchAll(/https?:\/\/[a-z0-9.-]+\.[a-z]{2,}[^"'<>\s\\]*/gi)) {
        if (SKIP.test(m[0])) continue;
        const origin = new URL(m[0]).origin;
        tally.set(origin, (tally.get(origin) ?? 0) + 1);
    }
    const site = [...tally].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "(no site link found)";
    console.log(`https://www.awwwards.com/sites/${slug} ${site}`);
}
