import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');
await page.click('#lightButton');

await page.getByText('restart.', { exact: true }).click();
await page.click('#yes');

await page.locator('#lightButton').waitFor({ state: 'visible' });
console.log('Game restarted');

await browser.close();