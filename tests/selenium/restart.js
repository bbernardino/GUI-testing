import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

await driver.get('http://localhost:8080');
await (await driver.wait(until.elementLocated(By.id('lightButton')), 5000)).click();

await driver.findElement(By.xpath("//*[text()='restart.']")).click();
await (await driver.wait(until.elementLocated(By.id('yes')), 5000)).click();

await driver.wait(until.elementIsVisible(await driver.wait(until.elementLocated(By.id('lightButton')), 5000)), 5000);
console.log('Game restarted');

await driver.quit();