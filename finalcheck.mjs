import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--no-sandbox','--font-render-hinting=none'] });
const errors = [];
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type()==='error') errors.push(m.text()); });
await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2600);
for (const [id, name] of [['enquiry','v-01-enquiry'],['about','v-02-about'],['trust','v-03-trust'],['social','v-04-social']]) {
  await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: 'start' }), id);
  await page.waitForTimeout(1700);
  await page.screenshot({ path: `/home/user/shots/${name}.png` });
}
const m = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
m.on('pageerror', e => errors.push('m:'+e.message));
await m.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await m.waitForTimeout(2600);
for (const [id, name] of [['collections','v-05-m-collections'],['products','v-06-m-products'],['visit','v-07-m-visit']]) {
  await m.evaluate((id) => document.getElementById(id)?.scrollIntoView({ block: 'start' }), id);
  await m.waitForTimeout(1700);
  await m.screenshot({ path: `/home/user/shots/${name}.png` });
}
// mobile sticky whatsapp bar visibility
await m.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
await m.waitForTimeout(900);
await m.screenshot({ path: '/home/user/shots/v-08-m-sticky.png' });
// enquiry submit flow (validation + wa link compose)
await m.evaluate(() => document.getElementById('enquiry')?.scrollIntoView({ block: 'start' }));
await m.waitForTimeout(900);
await m.fill('#name', 'Test User');
await m.fill('#whatsapp', '9876543210');
await m.fill('#message', 'Looking for a festive set');
const [popup] = await Promise.all([
  m.waitForEvent('popup', { timeout: 8000 }).catch(() => null),
  m.click('button[type="submit"]'),
]);
console.log(JSON.stringify({
  errors: errors.slice(0,6),
  waPopupUrl: popup ? popup.url().slice(0, 120) : 'no-popup',
}));
await b.close();
