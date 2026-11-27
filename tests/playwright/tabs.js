import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const context = await browser.newContext();

//open 3 tabs
const tabs = [];
for (let i = 0; i < 3; i++) {
    const page = await context.newPage();
    await page.goto('http://localhost:8080');
    tabs.push(page);
}

//light the fire in each tab
for (const [i, page] of tabs.entries()) {
    await page.bringToFront();
    await page.click('#lightButton');
    console.log(`Tab ${i + 1}: fire!`);
}

//await tabs[0].waitForTimeout(3000);
await browser.close();