import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');

//open the language menu and pick French
await page.hover('.customSelectOptions ul');
await page.click('li[data-language="fr"]');
await page.waitForURL(/lang=fr/);

console.log('french');
console.log('Button text:', await page.locator('#lightButton').innerText());

//await page.waitForTimeout(3000);
await browser.close();