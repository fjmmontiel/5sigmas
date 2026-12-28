// Exercise the same article/watch pairs before upload and against the deployed bytes.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { chromium } from 'playwright';

const live = process.argv.includes('--live');
const origin = live ? 'https://5sigmas.com' : (process.env.S5_PREVIEW_BASE || 'http://127.0.0.1:8000');
const names = (process.env.COMPANIES || '').split(' ').filter(Boolean);
assert(names.length && names.every(n => /^(?:(?:europa|sp500|apac|latam)\/)?[a-z0-9_-]+$/.test(n)));
const media = new Map();
for (const line of fs.readFileSync('.github/receipts/international-company-videos.sha256', 'utf8').trim().split('\n')) {
  const [hash, path] = line.split('  ');
  media.set(path, 'https://media.5sigmas.com/company-video/' + hash + '/' + path);
}
const batchSize = 10;
for (const width of [390, 1440]) {
  for (let start = 0; start < names.length; start += batchSize) {
    await verifyBatch(width, names.slice(start, start + batchSize));
  }
}

async function verifyBatch(width, batch) {
  const browser = await chromium.launch({channel: 'chrome'});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(live ? 45000 : 12000);
    await page.setViewportSize({width, height: 900});
    for (const name of batch) {
      const slug = 'analisis-de-empresas/' + name;
      assert.equal(media.has(slug + '-video.mp4'), media.has('en/' + slug + '-video.mp4'), name);
      for (const prefix of ['', 'en/']) {
        const article = '/' + prefix + slug + '/';
        const mp4 = prefix + slug + '-video.mp4';
        const source = media.get(mp4);
        const routes = [article];
        if (source) routes.push('/' + prefix + 'videos/' + slug + '-video/');
        for (const route of routes) {
          if (live) console.log('Checking', route, width);
          const response = await page.goto(origin + route, {waitUntil: 'domcontentloaded', timeout: 60000});
          assert.equal(response.status(), 200, route);
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://5sigmas.com' + route);
          await page.locator('article h1').first().waitFor();
          const other = prefix ? route.slice(3) : '/en' + route;
          assert.equal(await page.locator('a[hreflang=' + (prefix ? 'es' : 'en') + ']').first().getAttribute('href'), other);
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route);
          if (!source) continue;
          const player = page.locator(route === article ? 'video[data-s5-inline-video-player]' : 'video[data-s5-watch-player]');
          await player.scrollIntoViewIfNeeded();
          assert.equal(await player.locator('source').first().getAttribute('src'), source, route);
          if (route !== article) {
            assert.equal(await page.locator('.s5-video-watch__source-link').getAttribute('href'), 'https://5sigmas.com' + article);
          }
          // The content-addressed R2 URL is published only after the PR passes.
          await player.evaluate((v, local) => {
            v.muted = true;
            if (local) v.src = local;
            v.play().catch(error => { v.dataset.playError = error.message; });
          }, live ? null : '/' + mp4);
          await page.waitForFunction(v => v.dataset.playError || v.error || v.currentTime > 0.1 && v.videoWidth > 0, await player.elementHandle());
          assert.equal(await player.evaluate(v => { v.pause(); return v.dataset.playError || v.error?.message || null; }), null, route);
        }
      }
      console.log('PASS', name, width, 'ES/EN');
    }
  } finally {
    await browser.close();
  }
}
