import assert from 'node:assert/strict';
import {spawn, spawnSync} from 'node:child_process';
import {mkdirSync, readFileSync} from 'node:fs';
import {chromium} from 'playwright';

// npm is a .cmd on Windows, so it needs a shell there; CI runs on Linux.
const server = process.platform === 'win32'
  ? spawn('npm run serve', {stdio: 'ignore', shell: true})
  : spawn('npm', ['run', 'serve'], {stdio: 'ignore'});
const catalog = JSON.parse(readFileSync('site/.vitepress/theme/data/projects.json', 'utf8'));
const base = 'http://127.0.0.1:4173';
let browser;
try {
  for (let attempt = 0; attempt < 100; attempt++) {
    try {if ((await fetch(`${base}/`)).ok) break;} catch {}
    if (attempt === 99) throw Error('Production preview did not start');
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  browser = await chromium.launch({headless: true, args: ['--no-sandbox']});
  // The visitor's system prefers dark: Daylight still starts light.
  const context = await browser.newContext({viewport: {width: 1440, height: 1000}, colorScheme: 'dark'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const isDark = () => page.evaluate(() => document.documentElement.classList.contains('dark'));
  await page.goto(`${base}/`, {waitUntil: 'networkidle'});
  assert.match(await page.title(), /InTheFog/);
  await page.keyboard.press('Tab');
  assert.match(await page.evaluate(() => document.activeElement.textContent), /Skip to content/i);
  await page.keyboard.press('Enter');
  assert.equal(await isDark(), false, 'Light by default');
  const bar = page.getByRole('navigation', {name: 'Platforms'});
  assert.ok(await bar.getByRole('link', {name: 'Hyper-V', exact: true}).isVisible());
  assert.ok(!(await page.locator('.VPNavBarMenu').getByRole('button', {name: 'Platforms'}).isVisible()), 'The Platforms menu is for small screens only');
  mkdirSync('.artifacts/screenshots', {recursive: true});
  for (const theme of ['light', 'dark']) {
    if (theme === 'dark') await page.locator('.VPNavBarAppearance [role=switch][title="Switch to dark theme"]').click();
    assert.equal(await isDark(), theme === 'dark');
    const shot = await page.screenshot({path: `.artifacts/screenshots/home-${theme}.png`, fullPage: true, animations: 'disabled'});
    if (process.env.HCS_CAPTURE_SCREENSHOTS === '1') console.log(`HCS_SCREENSHOT:home-${theme}:${shot.toString('base64')}`);
  }
  await page.goto(`${base}/tools/`, {waitUntil: 'networkidle'});
  await page.getByLabel('Search tools').fill('hyper-v surveyor');
  await page.getByLabel('Platform', {exact: true}).selectOption('Hyper-V');
  assert.match(await page.getByRole('status').innerText(), /^1 tool found$/);
  await page.getByLabel('Platform', {exact: true}).selectOption('Azure Local');
  assert.match(await page.getByRole('heading', {name: 'No tools match yet.'}).innerText(), /No tools/);
  await page.getByRole('button', {name: 'Reset filters'}).click();
  assert.equal(await page.getByRole('status').innerText(), `${catalog.length} tools found`);
  await page.getByLabel('Search tools').focus();
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'platform-filter');
  assert.equal(await bar.locator('a.on').count(), 0, 'No platform is active on the tools page');
  for (const route of ['compare/', 'hyper-v/', 'azure-local/', 'azure-arc/', 'operations/', 'docs/', 'docs/azure-local/', 'docs/hyper-v/', 'docs/azure-arc/', 'docs/hybrid-operations/', 'about/']) {
    const response = await page.goto(`${base}/${route}`, {waitUntil: 'networkidle'});
    assert.equal(response.status(), 200, route);
    assert.ok(await page.getByRole('heading', {level: 1}).count(), route);
  }
  await page.goto(`${base}/hyper-v/`, {waitUntil: 'networkidle'});
  assert.equal(await bar.locator('a.on').innerText(), 'Hyper-V');
  await page.goto(`${base}/projects/`, {waitUntil: 'networkidle'});
  assert.match(page.url(), /\/tools\/$/, 'The old project directory goes to the tools catalog');
  await page.goto(`${base}/no-such-page/`, {waitUntil: 'networkidle'});
  assert.ok(await page.getByRole('heading', {name: /Page Not Found/i}).count());
  await page.setViewportSize({width: 390, height: 844});
  await page.goto(`${base}/`, {waitUntil: 'networkidle'});
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Mobile layout overflows');
  assert.ok(!(await bar.isVisible()), 'The platform bar is for wide screens');
  await page.getByRole('button', {name: 'mobile navigation'}).click();
  const mobileTools = page.locator('.VPNavScreen').getByRole('link', {name: 'Tools', exact: true});
  await mobileTools.waitFor({state: 'visible'});
  await mobileTools.click();
  await page.getByLabel('Search tools').waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Mobile catalog overflows');
  const mobile = await page.screenshot({path: '.artifacts/screenshots/tools-mobile.png', fullPage: true, animations: 'disabled'});
  if (process.env.HCS_CAPTURE_SCREENSHOTS === '1') console.log(`HCS_SCREENSHOT:tools-mobile:${mobile.toString('base64')}`);
  assert.deepEqual(errors, [], 'Browser runtime errors');
  console.log('Browser checks passed: keyboard, light default, themes, platform bar, filtering, reset, routes, redirect, 404, mobile navigation and layout.');
} finally {
  await browser?.close();
  // On Windows the server runs under a shell: end the whole tree, or the preview keeps the port with a stale file list.
  if (process.platform === 'win32') spawnSync('taskkill', ['/pid', String(server.pid), '/T', '/F'], {stdio: 'ignore'});
  else server.kill('SIGTERM');
}
