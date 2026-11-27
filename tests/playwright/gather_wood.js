import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

await page.goto('http://localhost:8080');
await page.click('#no'); //fix for sound popup
await page.click('#lightButton');

//stoke 5 times, waiting for the cooldown each time
for (let i = 0; i < 5; i++) {
    await page.click('#stokeButton:not(.disabled)', { timeout: 15000 });
    console.log('Stoked', i + 1);
}

//go to the forest and gather wood
await page.click('#location_outside', { timeout: 60000 });
await page.click('#gatherButton');
console.log('wood!');

//await page.waitForTimeout(3000);
await browser.close();