import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('firefox').build();

await driver.get('http://localhost:8080');

const lightButton = await driver.wait(until.elementLocated(By.id('lightButton')), 5000);
await lightButton.click();

console.log('fire!');

//await driver.sleep(3000);
await driver.quit();