# Dynamic Controls Automation

Automated Selenium WebDriver tests for [Dynamic Controls](https://the-internet.herokuapp.com/dynamic_controls). Each test runs on a freshly opened page using explicit waits (`driver.wait` + `until`) without `driver.sleep()`.

## How to Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the test suite:
   ```bash
   npm test
   ```

## Test Results

![Terminal showing both tests passing](assets/test-results.png)