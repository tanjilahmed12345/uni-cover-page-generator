#!/usr/bin/env node
/**
 * Export fidelity check. For every registered layout it
 *   1. screenshots the native browser render (`/?render=1&layout=<id>`, 794x1123 at DPR 2), and
 *   2. drives the REAL app (select the layout in the gallery, click "Download PNG"), saves the file
 *      the app produced,
 * then compares the two and writes `<id>-native.png`, `<id>-export.png`, `<id>-diff.png` and a
 * side-by-side `<id>-compare.png` (native | export | diff) to the output directory.
 *
 * Usage (after `npm run build`):
 *   node scripts/compare-export.mjs                          # all layouts -> tmp/export-compare
 *   node scripts/compare-export.mjs --layout a,b --out dir   # subset / output dir
 *   node scripts/compare-export.mjs --pdf                    # also download the PDF for each layout
 *   node scripts/compare-export.mjs --max-mean 6             # exit 1 if any mean abs diff exceeds 6
 *   node scripts/compare-export.mjs --max-band 6             # exit 1 if any text-line band differs in more than 6% of its pixels
 *   node scripts/compare-export.mjs --url http://127.0.0.1:4173   # use a running server
 *   CHROME_PATH=/path/to/chrome node scripts/compare-export.mjs
 *
 * "mean" is the mean absolute RGB difference per pixel (0..255); "px>40" is the share of pixels that
 * differ by more than 40. Both are small (antialiasing only) when the export matches the browser. Text
 * that is offset by a few px gives a clearly higher number and doubled glyphs in the diff image.
 * Whole-page numbers dilute a single wrapped line of small text (it can hide at a mean of 0.4), so
 * "band" is the worst horizontal strip (one text line high, BAND_PX image px) as the share of its pixels
 * that differ by more than 40. Antialiasing-only exports stay under about 2% (a sub-pixel shift of huge glyphs
 * reaches 3-5%); a line that wraps differently shows about 9% or more. Use --max-band 6 to fail on it.
 * Chrome is started with --remote-debugging-port=0 and only the processes started here are killed.
 * The "engine" column says whether the export used the primary path or logged the html2canvas
 * fallback. Needs Node 22+ (global WebSocket).
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function parseArgs(argv) {
  const args = { layouts: [], url: null, out: path.join(root, 'tmp', 'export-compare'), chrome: process.env.CHROME_PATH ?? null, pdf: false, maxMean: null, maxBand: null };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--layout') args.layouts.push(...argv[++i].split(',').filter(Boolean));
    else if (a === '--url') args.url = argv[++i];
    else if (a === '--out') args.out = path.resolve(argv[++i]);
    else if (a === '--chrome') args.chrome = argv[++i];
    else if (a === '--pdf') args.pdf = true;
    else if (a === '--max-mean') args.maxMean = Number(argv[++i]);
    else if (a === '--max-band') args.maxBand = Number(argv[++i]);
    else if (a === '--help' || a === '-h') {
      console.log('See the header of scripts/compare-export.mjs for usage.');
      process.exit(0);
    } else throw new Error(`Unknown argument: ${a}`);
  }
  return args;
}

function findChrome(explicit) {
  const found = [
    explicit,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ]
    .filter(Boolean)
    .find((c) => fs.existsSync(c));
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH or pass --chrome <path>.');
  return found;
}

const freePort = () =>
  new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
    server.on('error', reject);
  });

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      // not up yet
    }
    await sleep(200);
  }
  throw new Error(`Server did not respond at ${url}`);
}

/** Runs inside a blank page: decodes both PNGs, returns stats and a side-by-side image. */
async function inPageCompare(nativeB64, exportB64) {
  const load = (b64) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('cannot decode image'));
      img.src = `data:image/png;base64,${b64}`;
    });
  const A = await load(nativeB64);
  const B = await load(exportB64);
  const w = Math.min(A.width, B.width);
  const h = Math.min(A.height, B.height);
  const pixels = (img) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0);
    return x.getImageData(0, 0, w, h);
  };
  const da = pixels(A);
  const db = pixels(B);
  const diff = new ImageData(w, h);
  let sum = 0;
  let big = 0;
  const BAND_PX = 40;
  const bands = new Array(Math.ceil(h / BAND_PX)).fill(0);
  for (let i = 0; i < da.data.length; i += 4) {
    const d = (Math.abs(da.data[i] - db.data[i]) + Math.abs(da.data[i + 1] - db.data[i + 1]) + Math.abs(da.data[i + 2] - db.data[i + 2])) / 3;
    sum += d;
    if (d > 40) {
      big += 1;
      bands[Math.floor(i / 4 / w / BAND_PX)] += 1;
    }
    const v = 255 - Math.min(255, d * 3);
    diff.data[i] = diff.data[i + 1] = diff.data[i + 2] = v;
    diff.data[i + 3] = 255;
  }
  const png = (canvas) => canvas.toDataURL('image/png').split(',')[1];
  const dc = document.createElement('canvas');
  dc.width = w;
  dc.height = h;
  dc.getContext('2d').putImageData(diff, 0, 0);
  // Side by side at half size (one CSS px per image px at DPR 2) with a separator.
  const gap = 8;
  const sw = Math.round(w / 2);
  const sh = Math.round(h / 2);
  const sc = document.createElement('canvas');
  sc.width = sw * 3 + gap * 2;
  sc.height = sh;
  const sx = sc.getContext('2d');
  sx.fillStyle = '#ff00aa';
  sx.fillRect(0, 0, sc.width, sc.height);
  sx.imageSmoothingQuality = 'high';
  sx.drawImage(A, 0, 0, w, h, 0, 0, sw, sh);
  sx.drawImage(B, 0, 0, w, h, sw + gap, 0, sw, sh);
  sx.drawImage(dc, 0, 0, w, h, (sw + gap) * 2, 0, sw, sh);
  return { nativeSize: [A.width, A.height], exportSize: [B.width, B.height], mean: sum / (w * h), bigFrac: big / (w * h), band: (Math.max(...bands) / (w * BAND_PX)) * 100, diff: png(dc), side: png(sc) };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (typeof WebSocket === 'undefined') throw new Error('Node 22+ is required (global WebSocket).');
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
  process.on('SIGINT', async () => {
    await cleanup();
    process.exit(130);
  });

  try {
    let baseUrl = args.url;
    if (!baseUrl) {
      if (!fs.existsSync(path.join(root, 'dist', 'index.html'))) throw new Error('dist/ not found. Run `npm run build` first.');
      const port = await freePort();
      const server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
      cleanups.push(() => server.kill());
      baseUrl = `http://127.0.0.1:${port}`;
      await waitForHttp(baseUrl);
    }
    baseUrl = baseUrl.replace(/\/$/, '');
    fs.mkdirSync(args.out, { recursive: true });

    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-export-'));
    cleanups.push(() => fs.rmSync(profile, { recursive: true, force: true }));
    const chrome = spawn(findChrome(args.chrome), ['--remote-debugging-port=0', `--user-data-dir=${profile}`, '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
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
    const consoleLines = [];
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.consoleAPICalled') {
        consoleLines.push(`${msg.params.type}: ${msg.params.args.map((a) => a.value ?? a.description ?? '').join(' ')}`);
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
    const ev = async (expression) => {
      const r = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const settle = () =>
      ev(`Promise.all([document.fonts.ready, ...Array.from(document.images).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))]).then(() => new Promise(r => setTimeout(r, 500)))`);
    const waitFor = async (expr, tries = 100) => {
      for (let i = 0; i < tries; i += 1) {
        if (await ev(expr).catch(() => false)) return true;
        await sleep(100);
      }
      return false;
    };
    const download = async (dir, ext, buttonText) => {
      fs.rmSync(dir, { recursive: true, force: true });
      fs.mkdirSync(dir, { recursive: true });
      await send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: dir, eventsEnabled: false });
      if (buttonText === 'Download PDF') {
        // Primary button of the split download control.
        await ev(`(() => { const b = [...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Download PDF'); if (!b) throw new Error('no Download PDF button'); b.click(); })()`);
      } else {
        // Image formats live in the Radix dropdown next to it: open it (Radix opens on pointerdown), then pick the item.
        await ev(`(() => { const t = document.querySelector('button[aria-label="More download formats"]'); if (!t) throw new Error('no download menu button'); t.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' })); })()`);
        await sleep(400);
        await ev(`(() => { const m = [...document.querySelectorAll('[role=menuitem]')].find((b) => b.textContent.includes(${JSON.stringify(buttonText)})); if (!m) throw new Error('no ${buttonText} menu item'); m.click(); })()`);
      }
      for (let i = 0; i < 300; i += 1) {
        const done = fs.readdirSync(dir).filter((f) => f.endsWith(`.${ext}`));
        if (done.length) {
          await sleep(500);
          return path.join(dir, done[0]);
        }
        await sleep(200);
      }
      return null;
    };

    await page('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
    await page('Page.navigate', { url: `${baseUrl}/?render=1` });
    await waitFor(`!!document.querySelector('[data-layout-ids]')`);
    let ids = await ev(`(document.querySelector('[data-layout-ids]')?.getAttribute('data-layout-ids') || '').split(',').filter(Boolean)`);
    if (args.layouts.length > 0) {
      const unknown = args.layouts.filter((id) => !ids.includes(id));
      if (unknown.length) throw new Error(`Unknown layout id(s): ${unknown.join(', ')}. Registered: ${ids.join(', ')}`);
      ids = args.layouts;
    }

    const rows = [];
    for (const id of ids) {
      // 1. native render
      await page('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 2, mobile: false });
      await page('Page.navigate', { url: `${baseUrl}/?render=1&layout=${encodeURIComponent(id)}` });
      if (!(await waitFor(`!!document.querySelector('[data-cover-canvas]')`))) {
        rows.push({ id, error: 'native render did not appear' });
        continue;
      }
      await settle();
      const shot = await page('Page.captureScreenshot', { format: 'png' });
      fs.writeFileSync(path.join(args.out, `${id}-native.png`), Buffer.from(shot.data, 'base64'));

      // 2. real app: pick the layout, press Download PNG
      await page('Emulation.setDeviceMetricsOverride', { width: 1440, height: 1000, deviceScaleFactor: 1, mobile: false });
      await page('Page.navigate', { url: `${baseUrl}/` });
      await ev(`localStorage.clear()`);
      await page('Page.navigate', { url: `${baseUrl}/` });
      const sel = `button[data-layout-id="${id}"]`;
      if (!(await waitFor(`!!document.querySelector('${sel}')`))) {
        rows.push({ id, error: 'layout button not found in the gallery' });
        continue;
      }
      await ev(`(() => { const b = document.querySelector('${sel}'); b.scrollIntoView(); b.click(); })()`);
      await sleep(800);
      const pressed = await ev(`document.querySelector('${sel}').getAttribute('aria-pressed')`);
      await settle();
      consoleLines.length = 0;
      const t0 = Date.now();
      const file = await download(path.join(args.out, `dl-${id}`), 'png', 'Download PNG');
      const ms = Date.now() - t0;
      if (!file) {
        rows.push({ id, error: `no download (aria-pressed=${pressed})` });
        continue;
      }
      fs.copyFileSync(file, path.join(args.out, `${id}-export.png`));
      const engine = consoleLines.some((l) => /fallback/i.test(l)) ? 'fallback' : 'primary';
      if (args.pdf) {
        const pdfFile = await download(path.join(args.out, `dl-${id}-pdf`), 'pdf', 'Download PDF');
        if (pdfFile) fs.copyFileSync(pdfFile, path.join(args.out, `${id}.pdf`));
        fs.rmSync(path.join(args.out, `dl-${id}-pdf`), { recursive: true, force: true });
      }
      fs.rmSync(path.join(args.out, `dl-${id}`), { recursive: true, force: true });

      // 3. compare in a blank page
      await page('Page.navigate', { url: 'about:blank' });
      const a = fs.readFileSync(path.join(args.out, `${id}-native.png`)).toString('base64');
      const b = fs.readFileSync(path.join(args.out, `${id}-export.png`)).toString('base64');
      const res = await ev(`(${inPageCompare.toString()})(${JSON.stringify(a)}, ${JSON.stringify(b)})`);
      fs.writeFileSync(path.join(args.out, `${id}-diff.png`), Buffer.from(res.diff, 'base64'));
      fs.writeFileSync(path.join(args.out, `${id}-compare.png`), Buffer.from(res.side, 'base64'));
      rows.push({ id, pressed, engine, ms, mean: res.mean, big: res.bigFrac * 100, band: res.band, nativeSize: res.nativeSize, exportSize: res.exportSize });
    }

    console.log('\n' + 'layout'.padEnd(26) + 'engine'.padEnd(10) + 'native'.padEnd(12) + 'export'.padEnd(12) + 'mean'.padEnd(8) + 'px>40'.padEnd(9) + 'band'.padEnd(8) + 'time');
    let worst = 0;
    let worstBand = 0;
    let failed = 0;
    for (const r of rows) {
      if (r.error) {
        failed += 1;
        console.log(`${r.id.padEnd(25)} ERROR ${r.error}`);
        continue;
      }
      worst = Math.max(worst, r.mean);
      worstBand = Math.max(worstBand, r.band);
      const mismatch = r.nativeSize.join('x') !== r.exportSize.join('x');
      if (mismatch) failed += 1;
      console.log(
        `${r.id.padEnd(25)} ${r.engine.padEnd(9)} ${r.nativeSize.join('x').padEnd(11)} ${r.exportSize.join('x').padEnd(11)} ${r.mean.toFixed(2).padEnd(7)} ${(r.big.toFixed(2) + '%').padEnd(8)} ${(r.band.toFixed(2) + '%').padEnd(7)} ${(r.ms / 1000).toFixed(1)}s${mismatch ? '  SIZE MISMATCH' : ''}`,
      );
    }
    // Chrome may recreate empty download folders after they were removed; sweep them.
    for (const name of fs.readdirSync(args.out)) {
      if (name.startsWith('dl-')) fs.rmSync(path.join(args.out, name), { recursive: true, force: true });
    }
    console.log(`\nImages in ${args.out} (<id>-compare.png is native | export | diff).`);
    if (args.maxMean != null && worst > args.maxMean) {
      console.log(`Worst mean diff ${worst.toFixed(2)} exceeds --max-mean ${args.maxMean}.`);
      failed += 1;
    }
    if (args.maxBand != null && worstBand > args.maxBand) {
      console.log(`Worst band diff ${worstBand.toFixed(2)}% exceeds --max-band ${args.maxBand}.`);
      failed += 1;
    }
    await cleanup();
    process.exit(failed === 0 ? 0 : 1);
  } catch (error) {
    console.error(error.message ?? error);
    await cleanup();
    process.exit(2);
  }
}

main();
