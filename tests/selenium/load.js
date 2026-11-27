import { Builder, By } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

await driver.get('http://localhost:8080');

console.log('Title:', await driver.getTitle());
console.log('Body:', (await driver.findElement(By.css('body')).getText()).slice(0, 200));

await driver.quit();