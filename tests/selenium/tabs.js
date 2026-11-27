import { Builder, By, until } from 'selenium-webdriver';

const driver = await new Builder().forBrowser('chrome').build();

//open 3 tabs
await driver.get('http://localhost:8080');
for (let i = 0; i < 2; i++) {
    await driver.switchTo().newWindow('tab');
    await driver.get('http://localhost:8080');
}

//light the fire in each tab
const tabs = await driver.getAllWindowHandles();
for (const [i, tab] of tabs.entries()) {
    await driver.switchTo().window(tab);
    await (await driver.wait(until.elementLocated(By.id('lightButton')), 5000)).click();
    console.log(`Tab ${i + 1}: fire!`);
}

//await driver.sleep(3000);
await driver.quit();