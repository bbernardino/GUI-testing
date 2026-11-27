import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

await driver.get('http://localhost:8080');

//fix no sound popup
const noSound = await driver.wait(until.elementLocated(By.id('no')), 10000);
await noSound.click();
await driver.wait(until.stalenessOf(noSound), 5000);

await (await driver.wait(until.elementLocated(By.id('lightButton')), 5000)).click();

//stoke 5 times, waiting for the cooldown each time
for (let i = 0; i < 5; i++) {
    const stoke = await driver.wait(until.elementLocated(By.css('#stokeButton:not(.disabled)')), 15000);
    await stoke.click();
    console.log('Stoked', i + 1);
}

//go to the forest and gather wood
await (await driver.wait(until.elementLocated(By.id('location_outside')), 60000)).click();
await (await driver.wait(until.elementLocated(By.id('gatherButton')), 5000)).click();
console.log('wood!');

//await driver.sleep(3000);
await driver.quit();