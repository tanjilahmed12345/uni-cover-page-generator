#!/usr/bin/env node
/**
 * Generates public/og.png (1200x630 share image): a fan of real cover layouts next to the product
 * name, rendered in headless Chrome over CDP against `vite preview`.
 *
 * Usage (after `npm run build`):  node scripts/make-og-image.mjs [--out public/og.png]
 *   CHROME_PATH=/path/to/chrome node scripts/make-og-image.mjs
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outIdx = process.argv.indexOf('--out');
const out = path.resolve(root, outIdx > 0 ? process.argv[outIdx + 1] : 'public/og.png');

// Left to right, back to front. Each is a registered layout id (see src/layouts/registry.ts).
const COVERS = ['modern-hero-block', 'creative-arch-sun', 'classic-crest-seal', 'minimal-swiss'];
const COUNT = 44;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chromeCandidates = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const freePort = () =>
  new Promise((resolve) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => {
      const { port } = s.address();
      s.close(() => resolve(port));
    });
  });

const cleanups = [];
const cleanup = async () => {
  for (const fn of cleanups.reverse()) {
    try {
      await fn();
    } catch {
      // best effort
    }
  }
};

try {
  const chromePath = chromeCandidates.find((c) => fs.existsSync(c));
  if (!chromePath) throw new Error('Chrome not found. Set CHROME_PATH.');
  if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) throw new Error('dist/ not found. Run `npm run build` first.');

  const port = await freePort();
  const server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
  cleanups.push(() => server.kill());
  const base = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 100; i += 1) {
    try {
      if ((await fetch(base)).ok) break;
    } catch {
      // not up yet
    }
    await sleep(200);
  }

  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-og-'));
  cleanups.push(() => fs.rmSync(profile, { recursive: true, force: true }));
  const chrome = spawn(chromePath, ['--remote-debugging-port=0', `--user-data-dir=${profile}`, '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
  cleanups.push(() => chrome.kill());
  const portFile = path.join(profile, 'DevToolsActivePort');
  let debugPort;
  for (let i = 0; i < 100 && !debugPort; i += 1) {
    if (fs.existsSync(portFile)) debugPort = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
    else await sleep(100);
  }
  if (!debugPort) throw new Error('Chrome did not expose a debugging port.');

  const version = await (await fetch(`http://127.0.0.1:${debugPort}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  cleanups.push(() => ws.close());
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(JSON.stringify(msg.error)));
      else resolve(msg.result);
    }
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++nextId;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  await page('Page.enable');
  await page('Runtime.enable');
  const evaluate = async (expression) => {
    const r = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };

  // 1. Capture each cover at its native 794x1123 size (2x for crispness).
  const shots = [];
  await page('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
  for (const id of COVERS) {
    await page('Page.navigate', { url: `${base}/?render=1&layout=${id}` });
    for (let i = 0; i < 100; i += 1) {
      if (await evaluate(`!!document.querySelector('[data-cover-canvas]')`).catch(() => false)) break;
      await sleep(100);
    }
    await evaluate(`document.fonts.ready.then(() => true)`);
    await sleep(500);
    const { data } = await page('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 794, height: 1123, scale: 1 } });
    shots.push(`data:image/png;base64,${data}`);
  }

  // 2. Compose the 1200x630 card.
  const fan = [
    { x: 560, y: 160, r: -11, w: 250, z: 1 },
    { x: 680, y: 125, r: -4, w: 265, z: 2 },
    { x: 810, y: 140, r: 4, w: 265, z: 3 },
    { x: 935, y: 170, r: 10, w: 235, z: 4 },
  ];
  const covers = shots
    .map((src, i) => {
      const f = fan[i];
      return `<img src="${src}" style="position:absolute;left:${f.x}px;top:${f.y}px;width:${f.w}px;transform:rotate(${f.r}deg);z-index:${f.z};border-radius:4px;box-shadow:0 24px 50px -12px rgba(0,0,0,.55),0 4px 10px rgba(0,0,0,.3)" />`;
    })
    .join('');
  const html = `<!doctype html><html><body style="margin:0;width:1200px;height:630px;overflow:hidden;position:relative;font-family:-apple-system,'Inter','Segoe UI',Helvetica,Arial,sans-serif;background:radial-gradient(900px 600px at 85% 20%,#2c3f8f 0%,#18245a 45%,#0e1636 100%)">
    <div style="position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.07) 1.2px,transparent 1.2px);background-size:22px 22px"></div>
    <div style="position:absolute;left:72px;top:140px;width:450px;color:#fff">
      <div style="display:flex;align-items:center;gap:16px">
        <svg width="64" height="64" viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#fff"/><path d="M12 8h12l6 6v18a1.5 1.5 0 0 1-1.5 1.5h-16.5A1.5 1.5 0 0 1 10.5 32V9.5A1.5 1.5 0 0 1 12 8Z" fill="#1f2d6b"/><rect x="14" y="17" width="12" height="2.4" rx="1.2" fill="#f5a912"/><rect x="14" y="22" width="9" height="1.8" rx="0.9" fill="#fff" opacity=".7"/><rect x="14" y="26" width="11" height="1.8" rx="0.9" fill="#fff" opacity=".45"/></svg>
        <div style="font-size:46px;font-weight:800;letter-spacing:-1px">CoverCraft</div>
      </div>
      <div style="margin-top:44px;font-size:52px;line-height:1.08;font-weight:800;letter-spacing:-1.5px">University cover pages, designed.</div>
      <div style="margin-top:22px;font-size:23px;line-height:1.35;color:#c5cdf0">Pick a layout, add your details, download a print-ready A4 PDF or image.</div>
      <div style="margin-top:34px;display:inline-block;background:#f5a912;color:#1a1a2e;font-weight:800;font-size:24px;padding:10px 22px;border-radius:999px">${COUNT} layouts</div>
    </div>
    ${covers}
  </body></html>`;
  await page('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  const htmlFile = path.join(profile, 'og.html');
  fs.writeFileSync(htmlFile, html);
  await page('Page.navigate', { url: `file://${htmlFile}` });
  await sleep(1200);
  const { data } = await page('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 } });
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, Buffer.from(data, 'base64'));
  console.log(`Wrote ${path.relative(root, out)} (${fs.statSync(out).size} bytes)`);
} finally {
  await cleanup();
}
process.exit(0);
