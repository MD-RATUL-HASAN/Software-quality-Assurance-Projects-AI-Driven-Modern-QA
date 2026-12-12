const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';
const TIMEOUT = 10000;

describe('Dynamic Controls on the-internet.herokuapp.com', function () {
  let driver;

  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get(URL);
  });

  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it('Test 1: Remove the checkbox', async function () {
    const removeBtn = await driver.wait(
      until.elementLocated(By.css('#checkbox-example button')),
      TIMEOUT
    );
    await removeBtn.click();

    const messageEl = await driver.wait(
      until.elementLocated(By.id('message')),
      TIMEOUT
    );
    await driver.wait(until.elementTextIs(messageEl, "It's gone!"), TIMEOUT);

    const checkboxes = await driver.findElements(By.id('checkbox'));
    assert.strictEqual(checkboxes.length, 0, 'Checkbox should no longer be on the page');
  });

  it('Test 2: Enable the text field', async function () {
    const inputField = await driver.wait(
      until.elementLocated(By.css('#input-example input[type="text"]')),
      TIMEOUT
    );
    const isInitiallyEnabled = await inputField.isEnabled();
    assert.strictEqual(isInitiallyEnabled, false, 'Text field should start disabled');

    const enableBtn = await driver.wait(
      until.elementLocated(By.css('#input-example button')),
      TIMEOUT
    );
    await enableBtn.click();

    await driver.wait(until.elementIsEnabled(inputField), TIMEOUT);

    const myName = 'Your Name';
    await inputField.sendKeys(myName);

    const messageEl = await driver.wait(
      until.elementLocated(By.id('message')),
      TIMEOUT
    );
    await driver.wait(until.elementTextIs(messageEl, "It's enabled!"), TIMEOUT);

    const enteredValue = await inputField.getAttribute('value');
    assert.strictEqual(enteredValue, myName);
  });
});
