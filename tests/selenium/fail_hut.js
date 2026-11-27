import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

//If a popup (sound prompt, wanderer, etc.) is open, say no and wait for it to close
async function closePopup() {
    const popups = await driver.findElements(By.id('event'));
    if (popups.length === 0) return;
    const no = await driver.findElements(By.css('#event #no, #event #ignore, #event #deny, #event #leave, #event #goodbye, #event #end'));
    if (no.length > 0) await no[0].click();
    await driver.wait(until.stalenessOf(popups[0]), 5000);
}

//Close any popup, then click
async function click(id) {
    await closePopup();
    await (await driver.wait(until.elementLocated(By.id(id)), 10000)).click();
    await driver.sleep(500); // let tab slides finish
}

await driver.get('http://localhost:8080');
await driver.executeScript('Engine.options.doubleTime = true'); // hyper mode: 2x speed

await click('lightButton');
await driver.sleep(30_000); //kill time wait for the forest

//kill time gather wood
for (let i = 0; i < 10; i++) {
    await click('location_room');
    await click('stokeButton');
    await click('location_outside');
    await click('gatherButton');
    await driver.sleep(30_000);
}

//build the hut
await click('location_room');
await click('build_hut');
await driver.wait(until.elementLocated(By.xpath("//*[contains(text(), 'builder puts up a hut')]")), 10000);
console.log('built!');

await click('build_hut');
await driver.wait(until.elementLocated(By.xpath("//*[contains(text(), 'not enough wood')]")), 5000);
console.log('not enough wood for a second hut!');

await driver.quit();