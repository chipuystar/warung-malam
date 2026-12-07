// Warung Malam — take the entry's screenshots in headless Chromium.
// Serves game/ on a local port, opens each shot from shots.json at
// 1280x720, waits for window.__shotReady, saves a JPEG under screenshots/
// (each under the 256 KiB cap), and fails loudly on any page error,
// console error or network request outside the local server.
//
// Usage: node screenshots.mjs   (needs the Playwright Chromium build)

import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const PLAYWRIGHT_PATH = '/home/hatch/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const CHROME_EXEC = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const PORT = 8082;

const here = fileURLToPath(new URL('.', import.meta.url));
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
const screenshotsDir = join(here, 'screenshots');
mkdirSync(screenshotsDir, { recursive: true });

async function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Server is not up yet; keep waiting.
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error('Timed out waiting for server at ' + url);
}

async function main() {
  const { chromium } = await import(PLAYWRIGHT_PATH);
  const server = spawn('node', ['serve.ts', '--port', String(PORT)], {
    cwd: here,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let browser;
  const problems = [];
  try {
    await waitForServer(`http://127.0.0.1:${PORT}/`);
    const launchOptions = { headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] };
    if (existsSync(CHROME_EXEC)) launchOptions.executablePath = CHROME_EXEC;
    browser = await chromium.launch(launchOptions);
    const context = await browser.newContext({
      viewport: { width: 1280, height: 720 },
      deviceScaleFactor: 1,
    });
    for (const shot of shots) {
      const page = await context.newPage();
      page.on('pageerror', (err) => problems.push(`${shot.name}: ${err.message}`));
      page.on('console', (msg) => {
        if (msg.type() === 'error') problems.push(`${shot.name}: ${msg.text()}`);
      });
      page.on('request', (req) => {
        const u = req.url();
        if (!u.startsWith(`http://127.0.0.1:${PORT}/`) && !u.startsWith('data:')) {
          problems.push(`${shot.name}: external request ${u}`);
        }
      });
      await page.goto(`http://127.0.0.1:${PORT}/${shot.query}`, { waitUntil: 'load' });
      await page.waitForFunction(() => window.__shotReady === true, null, { timeout: 10000 });
      await page.screenshot({ path: join(screenshotsDir, shot.name), type: 'jpeg', quality: 82 });
      console.log('shot saved:', shot.name);
      await page.close();
    }
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
  if (problems.length) {
    console.error('screenshot problems:\n' + problems.join('\n'));
    process.exitCode = 1;
  }
}

main();
