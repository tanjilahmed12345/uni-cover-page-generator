#!/usr/bin/env node
/**
 * Renders every registered layout at its native 794x1123 size in headless Chrome (over CDP, against
 * `vite preview`) and reports layout problems that jsdom cannot see:
 *   - any element extending outside the canvas box
 *   - any element whose content is larger than its box (scrollHeight/scrollWidth > client size)
 *   - text/image elements that overlap each other
 * Each layout is checked with the sample data and with long "stress" data.
 *
 * Usage (after `npm run build`):
 *   node scripts/check-layout-overflow.mjs                       # all layouts, starts its own preview server
 *   node scripts/check-layout-overflow.mjs --layout classic-foo  # one or more ids (comma separated)
 *   node scripts/check-layout-overflow.mjs --url http://localhost:4173   # use a running server
 *   node scripts/check-layout-overflow.mjs --shots tmp/shots     # also save a PNG per layout and mode
 *   node scripts/check-layout-overflow.mjs --bengali             # also check with Bengali in every field (&sample=bn)
 *   CHROME_PATH=/path/to/chrome node scripts/check-layout-overflow.mjs
 *
 * Opt-outs for intentional effects: put `data-allow-overflow` on an element (or an ancestor) that
 * is meant to bleed or be clipped, and `data-allow-overlap` on text that is meant to overlap.
 * Exit code is 1 when any issue is found.
 */
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function parseArgs(argv) {
  const args = { layouts: [], url: null, shots: null, chrome: process.env.CHROME_PATH ?? null, stress: true, bengali: false };
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--layout') args.layouts.push(...argv[++i].split(',').filter(Boolean));
    else if (a === '--url') args.url = argv[++i];
    else if (a === '--shots') args.shots = argv[++i];
    else if (a === '--chrome') args.chrome = argv[++i];
    else if (a === '--no-stress') args.stress = false;
    else if (a === '--bengali') args.bengali = true;
    else if (a === '--help' || a === '-h') {
      console.log('See the header of scripts/check-layout-overflow.mjs for usage.');
      process.exit(0);
    } else throw new Error(`Unknown argument: ${a}`);
  }
  return args;
}

function findChrome(explicit) {
  const candidates = [
    explicit,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((c) => fs.existsSync(c));
  if (!found) throw new Error('Chrome not found. Set CHROME_PATH or pass --chrome <path>.');
  return found;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
    server.on('error', reject);
  });
}

async function waitForHttp(url, timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await sleep(200);
  }
  throw new Error(`Server did not respond at ${url}`);
}

/** Runs inside the page. Returns a list of issues for the rendered canvas. */
function inPageCheck() {
  const canvas = document.querySelector('[data-cover-canvas]');
  if (!canvas) return [{ type: 'no-canvas', detail: 'No [data-cover-canvas] found (unknown layout id?)' }];
  const issues = [];
  const box = canvas.getBoundingClientRect();
  if (Math.round(box.width) !== 794 || Math.round(box.height) !== 1123) {
    issues.push({ type: 'canvas-size', detail: `${box.width}x${box.height}, expected 794x1123` });
  }
  const label = (el) => {
    const text = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    const cls = typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : '';
    return `<${el.tagName.toLowerCase()}${cls}>${text ? ` "${text}"` : ''}`;
  };
  const allowed = (el, attr) => !!el.closest(`[${attr}]`);
  const round = (n) => Math.round(n * 10) / 10;

  if (canvas.scrollHeight > canvas.clientHeight + 1 || canvas.scrollWidth > canvas.clientWidth + 1) {
    issues.push({
      type: 'canvas-content-overflow',
      detail: `content ${canvas.scrollWidth}x${canvas.scrollHeight} exceeds canvas ${canvas.clientWidth}x${canvas.clientHeight}`,
    });
  }

  const all = Array.from(canvas.querySelectorAll('*'));
  for (const el of all) {
    if (allowed(el, 'data-allow-overflow')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    if (r.left < box.left - 1 || r.top < box.top - 1 || r.right > box.right + 1 || r.bottom > box.bottom + 1) {
      issues.push({
        type: 'outside-canvas',
        detail: `${label(el)} at x ${round(r.left - box.left)}..${round(r.right - box.left)}, y ${round(r.top - box.top)}..${round(r.bottom - box.top)}`,
      });
    }
    if (el instanceof HTMLElement && el.clientHeight > 0 && el.clientWidth > 0) {
      if (el.scrollHeight > el.clientHeight + 1) {
        issues.push({ type: 'scroll-height', detail: `${label(el)} content ${el.scrollHeight}px > box ${el.clientHeight}px` });
      } else if (el.scrollWidth > el.clientWidth + 1) {
        issues.push({ type: 'scroll-width', detail: `${label(el)} content ${el.scrollWidth}px > box ${el.clientWidth}px` });
      }
    }
  }

  // Overlap between text/image leaves that are not nested in each other.
  const leaves = all.filter((el) => {
    if (allowed(el, 'data-allow-overlap')) return false;
    if (el.tagName === 'IMG') return true;
    return Array.from(el.childNodes).some((n) => n.nodeType === 3 && n.textContent.trim() !== '');
  });
  const rects = leaves.map((el) => {
    if (el.tagName === 'IMG') return el.getBoundingClientRect();
    // Measure the text itself, not the (possibly stretched) element box.
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect();
  });
  for (let i = 0; i < leaves.length; i += 1) {
    for (let j = i + 1; j < leaves.length; j += 1) {
      if (leaves[i].contains(leaves[j]) || leaves[j].contains(leaves[i])) continue;
      const a = rects[i];
      const b = rects[j];
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      // Ignore line-box slop (glyph boxes of adjacent lines can touch by a pixel or two).
      if (w > 3 && h > 3) issues.push({ type: 'overlap', detail: `${label(leaves[i])} overlaps ${label(leaves[j])} by ${round(w)}x${round(h)}px` });
    }
  }
  return issues;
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
      const server = spawn(process.execPath, [path.join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', String(port), '--strictPort', '--host', '127.0.0.1'], {
        cwd: root,
        stdio: 'ignore',
      });
      cleanups.push(() => server.kill());
      baseUrl = `http://127.0.0.1:${port}`;
      await waitForHttp(baseUrl);
    }
    baseUrl = baseUrl.replace(/\/$/, '');

    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'cover-overflow-'));
    cleanups.push(() => fs.rmSync(profile, { recursive: true, force: true }));
    const chrome = spawn(
      findChrome(args.chrome),
      [
        '--remote-debugging-port=0',
        `--user-data-dir=${profile}`,
        '--headless=new',
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-gpu',
        '--hide-scrollbars',
        'about:blank',
      ],
      { stdio: 'ignore' },
    );
    cleanups.push(() => chrome.kill());

    // With port 0 Chrome writes the chosen port to DevToolsActivePort in the profile dir.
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
    await page('Emulation.setDeviceMetricsOverride', { width: 794, height: 1123, deviceScaleFactor: 1, mobile: false });
    const evaluate = async (expression) => {
      const r = await page('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    const open = async (query) => {
      await page('Page.navigate', { url: `${baseUrl}/?render=1&${query}` });
      for (let i = 0; i < 100; i += 1) {
        const ready = await evaluate(`!!document.querySelector('[data-cover-canvas]')`).catch(() => false);
        if (ready) break;
        await sleep(100);
      }
      // Web fonts and images must be settled before measuring.
      await evaluate(`Promise.all([document.fonts.ready, ...Array.from(document.images).map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; }))]).then(() => new Promise(r => setTimeout(r, 250)))`);
    };

    await open('');
    let ids = await evaluate(`(document.querySelector('[data-layout-ids]')?.getAttribute('data-layout-ids') || '').split(',').filter(Boolean)`);
    if (args.layouts.length > 0) {
      const unknown = args.layouts.filter((id) => !ids.includes(id));
      if (unknown.length) throw new Error(`Unknown layout id(s): ${unknown.join(', ')}. Registered: ${ids.join(', ')}`);
      ids = args.layouts;
    }
    if (args.shots) fs.mkdirSync(args.shots, { recursive: true });

    const modes = args.stress ? [['sample', ''], ['stress', '&stress=1&dateBorder=1']] : [['sample', '']];
    if (args.bengali) modes.push(['bengali', '&sample=bn']);
    let failures = 0;
    for (const id of ids) {
      for (const [mode, extra] of modes) {
        await open(`layout=${encodeURIComponent(id)}${extra}`);
        const issues = await evaluate(`(${inPageCheck.toString()})()`);
        if (args.shots) {
          const shot = await page('Page.captureScreenshot', { format: 'png' });
          fs.writeFileSync(path.join(args.shots, `${id}-${mode}.png`), Buffer.from(shot.data, 'base64'));
        }
        if (issues.length === 0) console.log(`PASS  ${id} (${mode})`);
        else {
          failures += issues.length;
          console.log(`FAIL  ${id} (${mode}): ${issues.length} issue(s)`);
          for (const issue of issues.slice(0, 15)) console.log(`      [${issue.type}] ${issue.detail}`);
          if (issues.length > 15) console.log(`      ... ${issues.length - 15} more`);
        }
      }
    }
    console.log(failures === 0 ? `\nAll ${ids.length} layout(s) OK.` : `\n${failures} issue(s) found.`);
    await cleanup();
    process.exit(failures === 0 ? 0 : 1);
  } catch (error) {
    console.error(error.message ?? error);
    await cleanup();
    process.exit(2);
  }
}

main();
