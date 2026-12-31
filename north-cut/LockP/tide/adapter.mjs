import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const require = createRequire(import.meta.url);
const PW_PATH = 'C:\\Users\\YOUR_USERNAME\\.gemini\\antigravity\\scratch\\gemini-autonomous-browser\\node_modules\\playwright-core';
const { chromium } = require(PW_PATH);

const CHROME_EXE = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = Number(process.env.CHROME_AI_STUDIO_PORT || 9222);
const CDP_URL = `http://127.0.0.1:${CDP_PORT}`;
const PROFILE_DIR = process.env.CHROME_AI_STUDIO_PROFILE || path.join(process.env.LOCALAPPDATA || 'C:\\Users\\Public', 'chrome-aistudio-mcp', 'profile');
const TTS_URL = 'https://aistudio.google.com/generate-speech';
const MIN_WORDS = 200; // Hard rule: ~1.5 min minimum @ ~148 WPM
const MAX_WORDS = 480; // Soft warning threshold for ~3.0 min max

function wordCount(str) {
  return String(str || '').replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length;
}

async function isCdpAlive() {
  try {
    const res = await fetch(`${CDP_URL}/json/version`, { signal: AbortSignal.timeout(1500) });
    return res.ok;
  } catch {
    return false;
  }
}

async function withBrowser(fn) {
  if (!(await isCdpAlive())) {
    throw new Error(`Chrome CDP not reachable on ${CDP_URL}. Call chrome_launch first and sign into Google AI Studio in that Chrome window.`);
  }
  const browser = await chromium.connectOverCDP(CDP_URL);
  try {
    const ctx = browser.contexts()[0];
    if (!ctx) throw new Error('No Chrome browser context found.');
    return await fn(ctx);
  } finally {
    await browser.close().catch(() => {});
  }
}

function pickAiStudioPage(ctx) {
  const pages = ctx.pages();
  return pages.find(p => p.url().includes('aistudio.google.com')) || pages[0];
}

async function saveAudioFromPage(page, outPath, capturedBuffers = []) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  // Priority 1: Full data:audio/* embedded in <audio>.src (> 1.5 MB base64 = full rendered WAV, NOT 0.04s stream stub)
  const audioData = await page.evaluate(async () => {
    const els = [...document.querySelectorAll('audio')];
    for (let i = els.length - 1; i >= 0; i--) {
      const a = els[i];
      const src = a.currentSrc || a.src || '';
      if (!src) continue;
      if (src.startsWith('data:audio/') && src.length > 500_000) {
        const [meta, b64] = src.split(',');
        return { kind: 'data_full', meta, b64, duration: a.duration || null };
      }
      if (src.startsWith('blob:') || (src.startsWith('http') && !src.endsWith('/null'))) {
        try {
          const r = await fetch(src);
          const ab = await r.arrayBuffer();
          if (ab.byteLength < 100_000) continue;
          const bytes = new Uint8Array(ab);
          let bin = '';
          const chunk = 0x8000;
          for (let j = 0; j < bytes.length; j += chunk) {
            bin += String.fromCharCode(...bytes.subarray(j, j + chunk));
          }
          return { kind: 'blob', ct: r.headers.get('content-type') || '', b64: btoa(bin), duration: a.duration || null };
        } catch {}
      }
    }
    return null;
  });
  if (audioData && audioData.b64) {
    const buf = Buffer.from(audioData.b64, 'base64');
    fs.writeFileSync(outPath, buf);
    return { method: audioData.kind, bytes: buf.length, duration: audioData.duration, outPath };
  }
  // Priority 2: Captured binary audio/* network response (>50KB)
  const biggest = capturedBuffers.sort((a, b) => b.buf.length - a.buf.length)[0];
  if (biggest && biggest.buf.length > 50_000) {
    fs.writeFileSync(outPath, biggest.buf);
    return { method: 'network_capture', bytes: biggest.buf.length, contentType: biggest.ct, outPath };
  }
  throw new Error('No full playable audio waveform found on page yet.');
}

const TOOLS = [
  {
    name: 'chrome_launch',
    description: 'Launch real Google Chrome with a dedicated persistent profile on CDP port 9222 so the user can log into Google AI Studio once and keep the session.',
    inputSchema: {
      type: 'object',
      properties: {
        url: { type: 'string', description: 'Optional start URL (defaults to https://aistudio.google.com/generate-speech).' }
      }
    }
  },
  {
    name: 'chrome_status',
    description: 'Check whether the dedicated Chrome CDP port is reachable, list open tabs, and detect Google AI Studio login/key state.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'open_aistudio_tts',
    description: 'Navigate the active Chrome tab to Google AI Studio Speech Playground (generate-speech).',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'inspect_aistudio_ui',
    description: 'Inspect current URL, selected speaker, style dropdown, alerts/errors, audio elements, and API-key badge on the active AI Studio tab.',
    inputSchema: { type: 'object', properties: {} }
  },
  {
    name: 'generate_tts_chunk',
    description: 'Generate expressive TTS audio inside the logged-in Google AI Studio Chrome tab and save it to disk. ENFORCES the mandatory 1.5 to 3.0 minute rule (>= 200 spoken words, recommended ~220-445 words).',
    inputSchema: {
      type: 'object',
      required: ['text', 'outPath'],
      properties: {
        voice: { type: 'string', description: 'Voice name (default: Sadaltager).' },
        style: { type: 'string', description: 'Baseline dropdown style (default: Narration).' },
        expression: { type: 'string', description: 'Turn-level Expression / speech_metadata.style direction (highs, lows, emotions, pace).' },
        text: { type: 'string', description: 'Verbatim spoken script with ONLY verified inline tags (<breath>, <short pause>, <sigh>, <laugh>). Must be 1.5-3.0 minutes (>= 200 words).' },
        outPath: { type: 'string', description: 'Absolute output file path (.wav or .mp3).' },
        timeoutMs: { type: 'number', description: 'Max wait for generation (default: 180000 ms).' },
        allowShortOverride: { type: 'boolean', description: 'Set true ONLY if the user explicitly overrides the 1.5-3.0 minute rule.' }
      }
    }
  },
  {
    name: 'save_current_audio',
    description: 'Save the most recent playable <audio> element from the active Google AI Studio Chrome tab to disk.',
    inputSchema: {
      type: 'object',
      required: ['outPath'],
      properties: {
        outPath: { type: 'string', description: 'Absolute output file path (.wav or .mp3).' }
      }
    }
  },
  {
    name: 'screenshot_tab',
    description: 'Capture a PNG screenshot of the active Chrome tab for visual verification.',
    inputSchema: {
      type: 'object',
      required: ['outPath'],
      properties: {
        outPath: { type: 'string', description: 'Absolute PNG path.' }
      }
    }
  }
];

async function handleTool(name, args = {}) {
  if (name === 'chrome_launch') {
    const startUrl = args.url || TTS_URL;
    if (await isCdpAlive()) {
      return { alreadyRunning: true, cdpUrl: CDP_URL, profileDir: PROFILE_DIR, message: 'Chrome is already running on CDP port.' };
    }
    if (!fs.existsSync(CHROME_EXE)) {
      throw new Error(`Google Chrome not found at ${CHROME_EXE}`);
    }
    fs.mkdirSync(PROFILE_DIR, { recursive: true });
    const child = spawn(CHROME_EXE, [
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${PROFILE_DIR}`,
      '--no-first-run',
      '--no-default-browser-check',
      startUrl
    ], { detached: true, stdio: 'ignore' });
    child.unref();
    for (let i = 0; i < 20; i++) {
      await new Promise(r => setTimeout(r, 500));
      if (await isCdpAlive()) {
        return { launched: true, pid: child.pid, cdpUrl: CDP_URL, profileDir: PROFILE_DIR, startUrl };
      }
    }
    throw new Error(`Launched Chrome (PID ${child.pid}), but CDP did not respond on ${CDP_URL} within 10s.`);
  }

  if (name === 'chrome_status') {
    const alive = await isCdpAlive();
    if (!alive) return { alive: false, cdpUrl: CDP_URL, profileDir: PROFILE_DIR };
    return await withBrowser(async ctx => {
      const tabs = [];
      for (const p of ctx.pages()) {
        const info = await p.evaluate(() => ({
          url: location.href,
          title: document.title,
          signedOut: location.href.includes('accounts.google.com'),
          hasKeyOff: document.body.innerText.includes('key_off') || document.body.innerText.includes('Link a paid API key'),
        })).catch(() => ({ url: p.url(), title: '', signedOut: false, hasKeyOff: false }));
        tabs.push(info);
      }
      return { alive: true, cdpUrl: CDP_URL, profileDir: PROFILE_DIR, tabs };
    });
  }

  if (name === 'open_aistudio_tts') {
    return await withBrowser(async ctx => {
      const page = pickAiStudioPage(ctx) || await ctx.newPage();
      await page.goto(TTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForTimeout(3000);
      return { url: page.url(), title: await page.title(), signedOut: page.url().includes('accounts.google.com') };
    });
  }

  if (name === 'inspect_aistudio_ui') {
    return await withBrowser(async ctx => {
      const page = pickAiStudioPage(ctx);
      if (!page) throw new Error('No open tab found.');
      return await page.evaluate(() => ({
        url: location.href,
        title: document.title,
        speakers: [...document.querySelectorAll('button')].map(b => (b.innerText || '').replace(/\s+/g, ' ').trim()).filter(t => t.includes('Speaker ')),
        styles: [...document.querySelectorAll('button')].map(b => (b.innerText || '').replace(/\s+/g, ' ').trim()).filter(t => t.includes('Style') || t.includes('Narration')),
        alerts: [...document.querySelectorAll('[role="alert"], mat-snack-bar-container')].map(e => e.innerText.trim()).filter(Boolean),
        audios: [...document.querySelectorAll('audio')].map(a => ({ hasSrc: !!(a.currentSrc || a.src), duration: a.duration || null })),
        hasKeyOff: document.body.innerText.includes('key_off'),
      }));
    });
  }

  if (name === 'save_current_audio') {
    return await withBrowser(async ctx => {
      const page = pickAiStudioPage(ctx);
      if (!page) throw new Error('No open tab found.');
      let done=page.waitForEvent('download',{timeout:10000});await page.locator('button:has-text("download")').last().click({timeout:4500});let file=await done;await file.saveAs(args.outPath);return file.suggestedFilename()
    });
  }

  if (name === 'screenshot_tab') {
    return await withBrowser(async ctx => {
      const page = pickAiStudioPage(ctx);
      if (!page) throw new Error('No open tab found.');
      fs.mkdirSync(path.dirname(args.outPath), { recursive: true });
      await page.screenshot({ path: args.outPath, fullPage: false });
      return { saved: true, outPath: args.outPath, url: page.url() };
    });
  }

  if (name === 'generate_tts_chunk') {
    const wc = wordCount(args.text);
    const estMin = Number((wc / 148).toFixed(2));
    if (!args.allowShortOverride && wc < MIN_WORDS) {
      throw new Error(`Rejected by mandatory 1.5-3.0 min rule: got ${wc} spoken words (~${estMin} min), minimum is ${MIN_WORDS} words (~1.35-1.5 min). Combine adjacent scenes into a 1.5-3.0 min chunk.`);
    }
    const voice = args.voice || 'Sadaltager';
    const style = args.style || 'Narration';
    const timeoutMs = Number(args.timeoutMs || 180000);
    const warnings = [];
    if (wc > MAX_WORDS) warnings.push(`Word count ${wc} (~${estMin} min) exceeds ~3.0 min guideline; consider splitting cleanly.`);

    return await withBrowser(async ctx => {
      const page = pickAiStudioPage(ctx) || await ctx.newPage();
      if (!page.url().includes('aistudio.google.com/generate-speech')) {
        await page.goto(TTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(3500);
      }
      if (page.url().includes('accounts.google.com')) {
        throw new Error('Google AI Studio is signed out in this Chrome window. Please log in once, then retry.');
      }

      const captured = [];
      const onResponse = async (res) => {
        try {
          const ct = (res.headers()['content-type'] || '').toLowerCase();
          if (res.status() === 200 && ct.startsWith('audio/')) {
            const buf = await res.body();
            if (buf && buf.length > 50_000) captured.push({ ct, buf });
          }
        } catch {}
      };
      page.on('response', onResponse);

      try {
        // Ensure a speech dialog is open
        const taLoc = page.locator('textarea[aria-label="Speech block text"]').first();
        if (!(await taLoc.isVisible().catch(() => false))) {
          await page.getByText('Create new dialog').first().click({ timeout: 10000 });
          await page.waitForTimeout(2000);
        }

        // Clear any existing error toast / overlay
        await page.keyboard.press('Escape').catch(() => {});
        await page.waitForTimeout(300);

        // Select Speaker -> requested voice (default Sadaltager)
        const spkBtn = page.locator('button:has-text("Speaker 1")').first();
        const curSpk = (await spkBtn.innerText().catch(() => '')).trim();
        if (!curSpk.includes(voice)) {
          await spkBtn.click({ timeout: 10000 });
          await page.waitForTimeout(1000);
          const sInput = page.locator('.cdk-overlay-container input[placeholder*="Search"], .cdk-overlay-container input[type="search"]').first();
          if (await sInput.isVisible().catch(() => false)) {
            await sInput.fill(voice);
            await page.waitForTimeout(800);
          }
          await page.locator('.cdk-overlay-container').getByText(voice, { exact: false }).first().click({ timeout: 10000 });
          await page.waitForTimeout(600);
          const closeDrawer = page.locator('.cdk-overlay-container button:has-text("close")').first();
          if (await closeDrawer.isVisible().catch(() => false)) {
            await closeDrawer.click();
          } else {
            await page.keyboard.press('Escape').catch(() => {});
          }
          await page.waitForTimeout(500);
        }

        // Set Style dropdown -> Narration
        const styleBtn = page.locator('button:has-text("Style")').first();
        if (await styleBtn.isVisible().catch(() => false)) {
          await styleBtn.click();
          await page.waitForTimeout(500);
          const opt = page.locator('.cdk-overlay-container').getByText(style, { exact: true }).first();
          if (await opt.isVisible().catch(() => false)) {
            await opt.click();
            await page.waitForTimeout(400);
          } else {
            await page.keyboard.press('Escape').catch(() => {});
          }
        }

        // Populate Expression field if visible / button opens input
        if (args.expression) {
          const exprBtn = page.locator('button:has-text("Expression")').first();
          if (await exprBtn.isVisible().catch(() => false)) {
            await exprBtn.click();
            await page.waitForTimeout(500);
            const exprInput = page.locator('.cdk-overlay-container textarea, .cdk-overlay-container input[type="text"], textarea[placeholder*="expression" i]').first();
            if (await exprInput.isVisible().catch(() => false)) {
              await exprInput.fill(args.expression);
              await page.waitForTimeout(300);
              const applyBtn = page.locator('.cdk-overlay-container button:has-text("Apply"), .cdk-overlay-container button:has-text("Save"), .cdk-overlay-container button:has-text("Done")').first();
              if (await applyBtn.isVisible().catch(() => false)) await applyBtn.click();
              else await page.keyboard.press('Escape').catch(() => {});
            } else {
              await page.keyboard.press('Escape').catch(() => {});
              warnings.push('Expression button opened inline tag picker instead of free-text style input; verify Expression manually if needed.');
            }
          }
        }

        // Fill verbatim spoken text
        await taLoc.fill(args.text, { timeout: 15000 });
        await page.waitForTimeout(500);

        // Remember prior audio count
        const priorAudioCount = await page.locator('audio').count();

        // Click Run
        await page.locator('button:has-text("Run")').last().click({ timeout: 10000 });

        const deadline = Date.now() + timeoutMs;
        while (Date.now() < deadline) {
          await page.waitForTimeout(2500);
          if (captured.length > 0) break;
          const snap = await page.evaluate((prev) => {
            const audios = [...document.querySelectorAll('audio')];
            const ready = audios.length > prev && audios.some(a => !!(a.currentSrc || a.src));
            const alerts = [...document.querySelectorAll('[role="alert"], mat-snack-bar-container')].map(e => e.innerText.trim()).filter(Boolean);
            return { ready, alerts };
          }, priorAudioCount);
          if (snap.ready) break;
          if (snap.alerts.some(a => /permission denied|error|failed|quota/i.test(a))) {
            throw new Error(`AI Studio returned error: ${snap.alerts.join(' | ')}`);
          }
        }

        const saved = await saveAudioFromPage(page, args.outPath, captured);
        return { ok: true, voice, style, wordCount: wc, estMin, warnings, ...saved };
      } finally {
        page.off('response', onResponse);
      }
    });
  }

  throw new Error(`Unknown tool: ${name}`);
}

// Stdio JSON-RPC 2.0 MCP Server Loop
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function send(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

rl.on('line', async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    return;
  }
  const { id, method, params } = req;
  if (method === 'notifications/initialized') return;
  try {
    if (method === 'initialize') {
      send({
        jsonrpc: '2.0',
        id,
        result: {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {} },
          serverInfo: { name: 'chrome-aistudio-mcp', version: '1.0.0' }
        }
      });
      return;
    }
    if (method === 'tools/list') {
      send({ jsonrpc: '2.0', id, result: { tools: TOOLS } });
      return;
    }
    if (method === 'tools/call') {
      const result = await handleTool(params.name, params.arguments || {});
      send({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] }
      });
      return;
    }
    if (id !== undefined) {
      send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
    }
  } catch (err) {
    if (id !== undefined) {
      send({
        jsonrpc: '2.0',
        id,
        result: { isError: true, content: [{ type: 'text', text: String(err?.message || err) }] }
      });
    }
  }
});
