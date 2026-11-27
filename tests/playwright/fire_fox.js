import { firefox } from 'playwright';

const browser = await firefox.launch({ headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');
await page.click('#lightButton');

console.log('fire!');

//await page.waitForTimeout(3000);
await browser.close();