import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--no-sandbox','--font-render-hinting=none'] });
const errors = [];
const page = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('console', m => { if (m.type()==='error') errors.push('console: '+m.text()); });
page.on('pageerror', e => errors.push('pageerror: '+e.message));
page.on('requestfailed', r => errors.push('reqfail: '+r.url()+' '+(r.failure()?.errorText||'')));

await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2600); // preloader finishes + hero settles
await page.screenshot({ path: '/home/user/shots/desktop-01-hero.png' });

// scroll through each section, letting reveal animations play
const targets = ['collections','lookbook','products','enquiry','about','trust','social','visit','final'];
let i = 2;
for (const id of targets) {
  await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' }), id);
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `/home/user/shots/desktop-${String(i).padStart(2,'0')}-${id}.png` });
  i++;
}

// interactions: lookbook viewer, product quick view, filter, fullscreen menu
await page.evaluate(() => document.getElementById('lookbook')?.scrollIntoView({block:'start'}));
await page.waitForTimeout(1200);
await page.locator('button[aria-label^="LOOK 01"]').first().click();
await page.waitForTimeout(1400);
await page.screenshot({ path: '/home/user/shots/desktop-11-lookbook-viewer.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(700);

await page.evaluate(() => document.getElementById('products')?.scrollIntoView({block:'start'}));
await page.waitForTimeout(1200);
await page.getByRole('button', { name: 'ETHNIC', exact: true }).first().click();
await page.waitForTimeout(1200);
await page.screenshot({ path: '/home/user/shots/desktop-12-filter-ethnic.png' });
await page.locator('button[aria-label*="open quick view"]').first().click();
await page.waitForTimeout(1400);
await page.screenshot({ path: '/home/user/shots/desktop-13-quickview.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(600);

await page.locator('button[aria-label="Open menu"]').click();
await page.waitForTimeout(1600);
await page.screenshot({ path: '/home/user/shots/desktop-14-menu.png' });
await page.keyboard.press('Escape');
await page.waitForTimeout(600);

// mobile
const m = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await m.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
await m.waitForTimeout(2600);
await m.screenshot({ path: '/home/user/shots/mobile-01-hero.png' });
let j = 2;
for (const id of ['collections','lookbook','products','enquiry','visit','final']) {
  await m.evaluate((id) => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' }), id);
  await m.waitForTimeout(1800);
  await m.screenshot({ path: `/home/user/shots/mobile-${String(j).padStart(2,'0')}-${id}.png` });
  j++;
}
await m.evaluate(() => document.getElementById('products')?.scrollIntoView({block:'start'}));
await m.waitForTimeout(1000);
await m.locator('button[aria-label*="open quick view"]').first().click();
await m.waitForTimeout(1400);
await m.screenshot({ path: '/home/user/shots/mobile-08-quickview.png' });
await m.keyboard.press('Escape');
await m.locator('button[aria-label="Open menu"]').click();
await m.waitForTimeout(1500);
await m.screenshot({ path: '/home/user/shots/mobile-09-menu.png' });

const doc = await page.evaluate(() => ({
  hOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  imgs: [...document.images].length,
  broken: [...document.images].filter(im => im.complete && im.naturalWidth === 0).map(im => im.currentSrc || im.src),
}));
console.log(JSON.stringify({ errors: errors.slice(0,12), doc }, null, 2));
await b.close();
