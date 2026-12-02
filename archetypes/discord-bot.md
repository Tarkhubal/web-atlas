# Archetype: Discord bot / community tool site

Looked at (2026-11-28, live pages and text): iHorizon (full source, gitlab.com/ihrz/ihorizon.org), https://mee6.xyz, https://sapph.xyz, https://dankmemer.lol, https://yagpdb.xyz, https://wickbot.com (hero, stats and nav only, features not in the captured text). Not inspected: dyno.gg and top.gg (403), carl.gg, tickettool.xyz, statbot.net (client-rendered shells with no readable content). So no claim below is about those.

## Visitors and jobs
- The admin deciding to add the bot. Needs in order: what it does for my server, is it safe (which permissions), is it free, does it stay up, who runs it.
- The member or mod sent a command name. Needs: syntax, options, permission, example reply, in under 10 seconds.
- The existing user. Needs: the dashboard, one click, from any page.
- Arrival is mostly a link shared in Discord, a bot listing, or a search for "<job> bot". So the link preview (below) is part of the design, and the phone is likely the first screen (links open in Discord's in-app browser; treat as an assumption, check analytics).
- Primary action: Add to Discord (OAuth). Secondary: Open dashboard, See commands, Join the community. At most two CTAs per section.

## Pages and what each must answer
1. `/` : what it does, for whom, free or not, add it now. Grammar below.
2. `/commands` : find any command by name or keyword, see options and a Discord preview. URL-state filters (`?q= &cat= &sort=`), grouped into 4 to 6 families, never 30 flat categories (iHorizon: 36 categories chunked into 5 families).
3. `/docs` : per module guide, permissions, troubleshooting, self-host. Same tokens as the site (iHorizon re-skins MkDocs Material by mapping `--md-*` variables to its tokens, `docs/en` and `docs/fr` trees). Sapphire and YAGPDB send detail and examples to docs rather than the home page.
4. Dashboard entry : a nav item "Open dashboard" top right (Sapphire), or "Login with Discord" (MEE6, YAGPDB). Auth is Discord OAuth (`identify` + `guilds`, observed on Wick). The app is a separate surface: neutral, dense, color lives in the content.
5. `/status` : measured numbers only (below).
6. `/premium` or `/pricing`, if any (below).
7. `/compare/<bot>` : sourced table, "last checked" date. iHorizon has 19 of them.
8. `/changelog` : dated entries; Wick links its v5.0.0 changelog from an announcement banner.
9. `/support` : community server invite, docs, contact, one page, no form wall.
10. Legal and trust : terms, privacy (what is stored: say "no messages stored" only if true), data deletion, ban appeal if the bot has a global blacklist. Discord's developer portal asks for terms and privacy URLs, so these pages exist anyway; make them readable.
11. Optional: `/welcome` after install, `/servers` showcase, `/self-host` for open-source bots.

## Home section grammar (delete any section you cannot fill with true content)
1. Hero. Headline with the product's own nouns ("Your whole Discord server, one bot", Sapphire's three short lines "Multi-purpose. Fully customizable. Completely free."). One filled Add button, one quiet link. Left-aligned or an inset card; avoid centered + gradient word + floating blobs.
2. Proof strip. Real servers with real member counts in a slow belt or two rows (iHorizon hero belts, Sapphire "Trusted by your favorite servers" with verified checks, Dank Memer "Servers using"). Logos alone prove nothing; counts do. Vet names, the strip is public (iHorizon filters NSFW names with a regex).
3. Numbers. 2 headline numbers + spec rows from one fetch. Wick's counters are outcomes ("Raids stopped", "Nukes stopped"); Dank Memer's are catalogue sizes ("100+ fish species") because it has no honest player count. Pick the number that is true and specific.
4. Capability sections. One section = one real output (a reply, an embed, a ticket panel), not icon + title + paragraph. MEE6 runs 9 sections of heading + long paragraph + Add button with no command shown; that is the pattern to avoid.
5. Safety: the permissions it asks for and why, in one block. iHorizon asks Administrator and says so in the FAQ.
6. The differentiator, once: pinned protection story (iHorizon), custom bot maker (MEE6), self-host one-liner (iHorizon terminal), Limit Increase and custom branding (Sapphire).
7. Free or Premium, stated plainly.
8. FAQ: free? permissions? where is my data? self-host? help? (iHorizon uses 9 `<details>`; head sticky on the left, answers on the right).
9. Closing Add CTA, warm, short. Footer: columns Bot / Developers / Community / Legal.

## Ways to show commands (pick one lead form, one supporting)
- Reply mock from real strings. A dark Discord-like window with the "staff used /mod warn" line, APP badge, embed fields. Content copied from the bot's own language files and command JSON, example people stay generic ("member", "staff"). Works when you own the strings. Trap: invented replies the bot never sends, 6 windows stretched with empty feed.
- Slash-picker preview: the list Discord shows while typing (`/music queue`, description, app name) plus the composer with one pill per required option (`search/SlashPreview.tsx`). Best per-command detail view; built purely from option metadata.
- Command chips by activity (Dank Memer): `/work shift`, `/fish catch` grouped under Currency, Fishing, Items, Pets, each group links to a page. Good for game bots; no search needed.
- Searchable index with family tiles that morph into the result list (view-transition names on tile, emoji, title), copy button with "Copied" in an `aria-live` region.
- Docs page per module: syntax, options table, required permission, example reply.
Do not put a command list in prose only (MEE6).

## Invite flow
- Button copy "Add to Discord" with the Discord mark. It opens the OAuth authorize URL in a new tab (`rel="noopener"`). Build it from one typed helper so every button agrees:
```ts
const PERM = { kick: 1n << 1n, ban: 1n << 2n, manageChannels: 1n << 4n, manageRoles: 1n << 28n, moderate: 1n << 40n } as const;

export function inviteUrl(clientId: string, perms: bigint, guildId?: string): string {
    const url = new URL("https://discord.com/oauth2/authorize");
    url.searchParams.set("client_id", clientId);
    url.searchParams.set("scope", "bot applications.commands");
    url.searchParams.set("permissions", perms.toString());
    if (guildId) url.searchParams.set("guild_id", guildId);
    return url.toString();
}
```
- Ask the minimum permissions and list them next to the button or in the FAQ. Administrator (`1n << 3n`) is a trust cost; if you need it, say why (iHorizon, Wick both request it).
- After install Discord redirects with the guild id: land on `/welcome` with the first 3 commands (`/setup`, `/help`) and a deep link to that server in the dashboard. Nobody does this well in what I looked at; it is a gap.
- Slop trap: "Add" and "Login" as two equal primaries (MEE6 nav: Premium + Login; hero: Add). One filled Add; dashboard is a nav text link.

## Status, premium, dashboard login
- Status: show only what the bot measures: ping, shards, servers, members, last update time (iHorizon takes them from its gateway; its snapshot paints first and a missing value is omitted). A separate `/status` page adds per-shard rows and incident history. Never "99.9% uptime" without a source. Sapphire and YAGPDB link Status from the nav.
- One number, one source: MEE6 prints "20+ million" and "21 Million" servers on one page; iHorizon prints 596, 710 and 339 commands on three. Read every figure from one function.
- Premium: MEE6, Dank Memer, Wick (Diamond), YAGPDB keep premium as a nav button or link with no price on the home page. Put the price and the free list on `/premium`, as a feature-by-row table, one sentence on what it funds. If there is none, say "No premium, no locked feature" in the FAQ (iHorizon). Trap: countdown banners with exclamation marks on the home ("Black Friday deals live now!!!!!" on Dank Memer, a `/poll` sticker banner on MEE6).
- Dashboard login: Discord OAuth, then a server picker listing only guilds where the user can manage the server, each row with icon, name and "Bot is here / Add bot". Keep one dashboard URL (Wick lists "New Dashboard" and "Old Dashboard" in the nav, which makes a visitor choose).

## Mobile
- Top bar: logo + short CTA ("Ajouter"). Bottom floating tab bar with 4 destinations (Home, Commands, Compare, More sheet), compact on scroll down; targets 48px, in the thumb zone.
- Mock windows keep their copy above, never side by side; the family list becomes rows; filters go to a bottom sheet; tables become a criterion row above its two answers.

## Link previews
Per-page 1200x630 card and a `theme-color` per page: Discord paints the embed side bar with it. Test by pasting the URL in a private channel before launch.
```ts
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
    title: "Commands",
    description: "All 339 commands, searchable.",
    openGraph: { images: [{ url: "/og/commands.png", width: 1200, height: 630 }] },
};
export const viewport: Viewport = { themeColor: "#2b6fe0" };
```

## Three directions (choose one; do not reuse the last project's)
- Utility, honest and dense (iHorizon, YAGPDB): neutral surfaces, real replies, numbers, FAQ. Slop trap: centered hero + gradient word + bento of icons. Move: inset hero card with a brand drawing tied to the name, windows top-aligned.
- Game or world (Dank Memer, MEE6): custom character or pixel art, item cards, commands as chips, "How it works" in 4 steps. Art must be drawn or licensed, never AI-generated. Trap: Black Friday banner and "SALE" badges in the nav.
- Security (Wick): outcome counters, a before/after story of an attack stopped, sober dark surface, dashboard screenshot. Trap: skull and shield stock imagery, fake "threats blocked" numbers.

## Before designing, get
Real command source (JSON or API), live stats endpoint or none, what is free, permissions needed and why, languages, dashboard URL, community invite, legal URLs, 3 real reviews with source or none. Missing items: leave the section out, never invent.
Rules that hold: no eyebrow labels above titles, no emoji as icons or bullets, no fake testimonials or "trusted by" logos, no placeholder names (Maya, Alex), title and one sentence per section. See `craft/unslop.md`, `craft/polish.md`.
