// Captures the game's screenshots with headless Chromium over the DevTools protocol: serves game/,
// opens each ?shot= scene at 1280x800 and saves a JPEG. Usage: node tools/capture.mjs <chrome> <outdir>
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [chrome, outDir = 'screenshots', only, list = 'shots.json'] = process.argv.slice(2);
const shots = JSON.parse(readFileSync(list, 'utf8')).filter((s) => !only || s.name.includes(only));
mkdirSync(outDir, { recursive: true });
const port = 8790;
const server = spawn(process.execPath, ['serve.ts', '--port', String(port)], { stdio: 'ignore' });
const browser = spawn(chrome, ['--headless', '--remote-debugging-port=9333', '--no-sandbox', '--hide-scrollbars', '--window-size=1280,800', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);

const targets = await (await fetch('http://127.0.0.1:9333/json/list')).json();
const page = targets.find((t) => t.type === 'page');
const ws = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let id = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.method === 'Runtime.exceptionThrown') console.log('PAGE ERROR', JSON.stringify(msg.params.exceptionDetails).slice(0, 600));
  if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') console.log('CONSOLE ERROR', JSON.stringify(msg.params.args).slice(0, 400));
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  }
});
const send = (method, params = {}) => new Promise((r) => { const n = ++id; pending.set(n, r); ws.send(JSON.stringify({ id: n, method, params })); });

await send('Runtime.enable');
await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
for (const s of shots) {
  const url = /^(file|https?):/.test(s.query) ? s.query : `http://127.0.0.1:${port}/${s.query}`;
  if (s.w) await send('Emulation.setDeviceMetricsOverride', { width: s.w, height: s.h, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url });
  await sleep(s.wait ?? 2500);
  const res = await send('Page.captureScreenshot', { format: 'jpeg', quality: s.quality ?? 88 });
  const buf = Buffer.from(res.result.data, 'base64');
  writeFileSync(join(outDir, s.name), buf);
  console.log(s.name, buf.length);
}
ws.close();
browser.kill();
server.kill();
