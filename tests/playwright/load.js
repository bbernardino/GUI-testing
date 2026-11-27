import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');

console.log('Title:', await page.title());
console.log('Body:', (await page.locator('body').innerText()).slice(0, 200));

await browser.close();