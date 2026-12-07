// Phone-size screenshots through the Chrome DevTools protocol of a headless Chromium
// ($CHROME_BIN, else the system Chromium, else Playwright's headless shell: see cdp.mjs).
// usage: node shot.mjs <url> <out-prefix> [js-step ...]
// Each js step runs in the page, then a shot <out-prefix>-<n>.png is taken (n = 0 before any step).
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { browserCommand } from './cdp.mjs';

const [url, prefix, ...steps] = process.argv.slice(2);
const port = 9333 + Math.floor(Math.random() * 500);
const [bin, args] = browserCommand(port);
// Headless reports hover: none; a desktop screen has a mouse, so (hover: hover) and (pointer: fine) must match.
if (process.env.DESKTOP) args.unshift('--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4');
const proc = spawn(bin, args, { stdio: 'ignore' });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let target;
for (let i = 0; i < 50 && !target; i++) {
    await sleep(100);
    try {
        const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        target = list.find((t) => t.type === 'page');
    } catch { /* not up yet */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });

// Desktop is always 16:9: DESKTOP=1 is 1920x1080, DESKTOP=2560 the 1440p screen (the frame must fill it),
// DESKTOP=1440 the smaller laptop (1440x900). Desktop keeps a mouse pointer, so hover media queries match.
const desktop = { '1': { width: 1920, height: 1080 }, '2560': { width: 2560, height: 1440 }, '1440': { width: 1440, height: 900 } }[process.env.DESKTOP ?? ''] ?? null;
await send('Emulation.setDeviceMetricsOverride', desktop
    ? { ...desktop, deviceScaleFactor: 1, mobile: false }
    : { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
if (!desktop) {
    await send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Mobile Safari/537.36' });
}
await send('Page.enable');
await send('Page.navigate', { url });
await sleep(Number(process.env.WAIT ?? 6000));

const shot = async (n) => {
    const res = await send('Page.captureScreenshot', { format: 'png' });
    writeFileSync(`${prefix}-${n}.png`, Buffer.from(res.result.data, 'base64'));
};
await shot(0);
for (let i = 0; i < steps.length; i++) {
    const res = await send('Runtime.evaluate', { expression: steps[i], awaitPromise: true, returnByValue: true });
    if (res.result?.exceptionDetails) console.error('step', i + 1, res.result.exceptionDetails.text);
    else if (res.result?.result?.value !== undefined) console.log('step', i + 1, JSON.stringify(res.result.result.value));
    await sleep(900);
    await shot(i + 1);
}
ws.close();
proc.kill();
