// Warung Malam — end-to-end playtest in headless Chromium. Plays the real
// game with real mouse clicks: title -> talk to Mama -> take the chili from
// the shelf -> take the mortar from under the counter -> combine them in the
// inventory -> serve Mama -> win screen -> play again. Any step that does
// not change the game as expected fails the run.
//
// Usage: node playtest.mjs

import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const PLAYWRIGHT_PATH = '/home/hatch/.npm/_npx/e41f203b7505f1fb/node_modules/playwright/index.mjs';
const CHROME_EXEC = '/home/hatch/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome';
const PORT = 8083;

const here = fileURLToPath(new URL('.', import.meta.url));

async function waitForServer(url, timeoutMs = 8000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // Not up yet.
    }
    await new Promise((r) => setTimeout(r, 120));
  }
  throw new Error('Timed out waiting for server at ' + url);
}

function check(name, ok) {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name);
  if (!ok) process.exitCode = 1;
}

async function main() {
  const { chromium } = await import(PLAYWRIGHT_PATH);
  const server = spawn('node', ['serve.ts', '--port', String(PORT)], {
    cwd: here,
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  let browser;
  try {
    await waitForServer(`http://127.0.0.1:${PORT}/`);
    const launchOptions = { headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] };
    if (existsSync(CHROME_EXEC)) launchOptions.executablePath = CHROME_EXEC;
    browser = await chromium.launch(launchOptions);
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    const errors = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    await page.goto(`http://127.0.0.1:${PORT}/`, { waitUntil: 'load' });
    await page.waitForTimeout(400);

    // Title screen is showing; click anywhere to start.
    await page.mouse.click(640, 360);
    await page.waitForTimeout(200);
    // Click Mama (hotspot centre ~962, 350 in 1280x720 space).
    await page.mouse.click(962, 350);
    await page.waitForTimeout(200);
    let text = await page.evaluate(() => document.getElementById('status').textContent);
    check('Mama talks about the lost recipe', text.includes('Resep sambalku hilang'));
    // Click the spice shelf (centre ~210, 240).
    await page.mouse.click(210, 240);
    await page.waitForTimeout(200);
    text = await page.evaluate(() => document.getElementById('status').textContent);
    check('shelf gives the dried chili', text.includes('cabai kering'));
    // Click under the counter (centre ~588, 504).
    await page.mouse.click(588, 504);
    await page.waitForTimeout(200);
    text = await page.evaluate(() => document.getElementById('status').textContent);
    check('under the counter gives the stone mortar', text.includes('cobek batu'));
    // Combine: click the chili slot, then the mortar slot.
    await page.mouse.click(84, 672);
    await page.waitForTimeout(150);
    await page.mouse.click(192, 672);
    await page.waitForTimeout(200);
    text = await page.evaluate(() => document.getElementById('status').textContent);
    check('combining chili + mortar makes sambal', text.includes('Sambal Mama kembali'));
    // Serve Mama: click her again to reach the win screen.
    await page.mouse.click(962, 350);
    await page.waitForTimeout(300);
    await page.screenshot({ path: 'playtest-win.jpg', type: 'jpeg', quality: 80 });
    // Win screen shows; click anywhere to play again.
    await page.mouse.click(640, 360);
    await page.waitForTimeout(200);
    text = await page.evaluate(() => document.getElementById('status').textContent);
    check('play again restarts with the opening line', text.includes('Resep sambalku hilang'));
    check('no page or console errors', errors.length === 0);
    if (errors.length) console.error(errors.join('\n'));
  } finally {
    if (browser) await browser.close();
    server.kill();
  }
}

main();
