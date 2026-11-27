import { chromium } from 'playwright';

const browser = await chromium.launch({ channel: 'chrome', headless: false });
const page = await browser.newPage();

//If a popup (sound prompt, wanderer, etc.) gets in the way, say no
await page.addLocatorHandler(page.locator('#event'), async () => {
    await page.locator('#no, #ignore, #deny, #leave, #goodbye, #end').first().click();
});

await page.clock.install();
await page.goto('http://localhost:8080');

await page.click('#lightButton');
await page.clock.runFor(60_000); //kill time wait for forest

//kill time gather wood
for (let i = 0; i < 10; i++) {
    await page.click('#location_room');
    await page.click('#stokeButton');
    await page.click('#location_outside');
    await page.click('#gatherButton');
    await page.clock.runFor(60_000);
}

await page.click('#location_room');
await page.click('#build_hut');
await page.getByText('builder puts up a hut').waitFor();
console.log('built!');

//try to build a second hut without enough wood
await page.click('#build_hut');
await page.getByText('not enough wood').waitFor();
console.log('not enough wood for a second hut!');

await browser.close();