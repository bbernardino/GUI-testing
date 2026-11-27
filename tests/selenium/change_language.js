import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

await driver.get('http://localhost:8080');

//open the language menu and pick French
const menu = await driver.wait(until.elementLocated(By.css('.customSelectOptions ul')), 5000);
await driver.actions().move({ origin: menu }).perform();
await driver.sleep(1000); // let the menu expand

await driver.findElement(By.css('li[data-language="fr"]')).click();
await driver.wait(until.urlContains('lang=fr'), 5000);

console.log('french');
const button = await driver.wait(until.elementLocated(By.id('lightButton')), 5000);
console.log('Button text:', await button.getText());

//await driver.sleep(3000);
await driver.quit();