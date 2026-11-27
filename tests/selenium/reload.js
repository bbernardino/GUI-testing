import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

await driver.get('http://localhost:8080');
await (await driver.wait(until.elementLocated(By.id('lightButton')), 5000)).click();
console.log('fire!');

await driver.navigate().refresh();

//after reloading, the fire should still be lit
const stoke = await driver.wait(until.elementLocated(By.id('stokeButton')), 5000);
await driver.wait(until.elementIsVisible(stoke), 5000);
console.log('PASS: fire is still lit after reload');

//await driver.sleep(3000);
await driver.quit();