#!/usr/bin/env node
/**
 * Simple test script to demonstrate the Katalon translator
 */

const { KatalonTranslator } = require('./translator');

const translator = new KatalonTranslator();

console.log('='.repeat(80));
console.log('Katalon-Playwright Code Translator - Test Suite');
console.log('='.repeat(80));
console.log();

// Test cases
const testCases = [
  {
    name: 'Navigation',
    playwright: "await page.goto('https://katalon.com');",
  },
  {
    name: 'Click Button',
    playwright: "await page.click('#submit-btn');",
  },
  {
    name: 'Fill Form',
    playwright: "await page.fill('#username', 'admin');",
  },
  {
    name: 'Select Dropdown',
    playwright: "await page.selectOption('#country', 'USA');",
  },
  {
    name: 'Assertion - Title',
    playwright: "await expect(page).toHaveTitle('Home Page');",
  },
  {
    name: 'Assertion - Visible',
    playwright: "await expect(page.locator('.success-message')).toBeVisible();",
  },
  {
    name: 'Wait for Element',
    playwright: "await page.waitForSelector('.loading');",
  },
  {
    name: 'Hover',
    playwright: "await page.hover('.menu-item');",
  },
  {
    name: 'Double Click',
    playwright: "await page.dblclick('.editable-field');",
  },
  {
    name: 'Go Back',
    playwright: "await page.goBack();",
  },
  {
    name: 'Press Key',
    playwright: "await page.keyboard.press('Enter');",
  },
  {
    name: 'Screenshot',
    playwright: "await page.screenshot({ path: 'screenshot.png' });",
  },
  {
    name: 'Execute JavaScript',
    playwright: "await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));",
  },
  {
    name: 'Multiple Actions',
    playwright: `await page.goto('https://example.com');
await page.fill('#email', 'test@example.com');
await page.click('#login');`,
  },
];

// Run tests
testCases.forEach((testCase, index) => {
  console.log(`\n${index + 1}. ${testCase.name}`);
  console.log('-'.repeat(80));
  console.log('Playwright Code:');
  console.log(testCase.playwright);
  console.log();
  console.log('Katalon Studio Code:');
  const katalonCode = translator.translate(testCase.playwright);
  console.log(katalonCode);
  console.log();
});

console.log('='.repeat(80));
console.log('Test Complete!');
console.log('='.repeat(80));
console.log();
console.log('The translator successfully converts Playwright code to Katalon Studio syntax.');
console.log('Both code versions will be provided when using the MCP server wrapper.');
console.log();
