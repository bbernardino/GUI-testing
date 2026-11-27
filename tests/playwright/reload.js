import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');
await page.click('#lightButton');
console.log('fire!');

await page.reload();

//after reloading, the fire should still be lit
await page.locator('#stokeButton').waitFor({ state: 'visible' });
console.log('PASS: fire is still lit after reload');

//await page.waitForTimeout(3000);
await browser.close();