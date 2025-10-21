/**
 * Translates Playwright code to Katalon Studio code
 */

class KatalonTranslator {
  /**
   * Translates a Playwright code snippet to Katalon Studio syntax
   * @param {string} playwrightCode - The Playwright code to translate
   * @returns {string} The equivalent Katalon Studio code
   */
  translate(playwrightCode) {
    if (!playwrightCode) return '';

    let katalonCode = playwrightCode;

    // Navigation
    katalonCode = katalonCode.replace(
      /await page\.goto\(['"](.+?)['"]\);?/g,
      "WebUI.navigateToUrl('$1')"
    );

    katalonCode = katalonCode.replace(
      /await page\.goBack\(\);?/g,
      "WebUI.back()"
    );

    // Click actions
    katalonCode = katalonCode.replace(
      /await page\.click\(['"](.+?)['"]\);?/g,
      "WebUI.click(findTestObject('Object Repository/$1'))"
    );

    katalonCode = katalonCode.replace(
      /await page\.dblclick\(['"](.+?)['"]\);?/g,
      "WebUI.doubleClick(findTestObject('Object Repository/$1'))"
    );

    // Type/Fill actions
    katalonCode = katalonCode.replace(
      /await page\.fill\(['"](.+?)['"], ['"](.*?)['"]\);?/g,
      "WebUI.setText(findTestObject('Object Repository/$1'), '$2')"
    );

    katalonCode = katalonCode.replace(
      /await page\.type\(['"](.+?)['"], ['"](.*?)['"]\);?/g,
      "WebUI.setText(findTestObject('Object Repository/$1'), '$2')"
    );

    // Select actions
    katalonCode = katalonCode.replace(
      /await page\.selectOption\(['"](.+?)['"], ['"](.*?)['"]\);?/g,
      "WebUI.selectOptionByValue(findTestObject('Object Repository/$1'), '$2', false)"
    );

    // Hover actions
    katalonCode = katalonCode.replace(
      /await page\.hover\(['"](.+?)['"]\);?/g,
      "WebUI.mouseOver(findTestObject('Object Repository/$1'))"
    );

    // Press key
    katalonCode = katalonCode.replace(
      /await page\.press\(['"](.+?)['"], ['"](.*?)['"]\);?/g,
      "WebUI.sendKeys(findTestObject('Object Repository/$1'), Keys.chord('$2'))"
    );

    katalonCode = katalonCode.replace(
      /await page\.keyboard\.press\(['"](.+?)['"]\);?/g,
      "WebUI.sendKeys(null, Keys.chord('$1'))"
    );

    // Wait actions
    katalonCode = katalonCode.replace(
      /await page\.waitForTimeout\((\d+)\);?/g,
      "WebUI.delay($1 / 1000)"
    );

    katalonCode = katalonCode.replace(
      /await page\.waitForSelector\(['"](.+?)['"]\);?/g,
      "WebUI.waitForElementVisible(findTestObject('Object Repository/$1'), 30)"
    );

    // Screenshot
    katalonCode = katalonCode.replace(
      /await page\.screenshot\(\{[^}]*path:\s*['"](.+?)['"]/g,
      "WebUI.takeScreenshot('$1'"
    );

    // Assertions/Verifications
    katalonCode = katalonCode.replace(
      /await expect\(page\)\.toHaveTitle\(['"](.+?)['"]\);?/g,
      "WebUI.verifyMatch(WebUI.getWindowTitle(), '$1', false)"
    );

    katalonCode = katalonCode.replace(
      /await expect\(page\)\.toHaveURL\(['"](.+?)['"]\);?/g,
      "WebUI.verifyMatch(WebUI.getUrl(), '$1', false)"
    );

    katalonCode = katalonCode.replace(
      /await expect\(page\.locator\(['"](.+?)['"]\)\)\.toBeVisible\(\);?/g,
      "WebUI.verifyElementVisible(findTestObject('Object Repository/$1'))"
    );

    katalonCode = katalonCode.replace(
      /await expect\(page\.locator\(['"](.+?)['"]\)\)\.toHaveText\(['"](.+?)['"]\);?/g,
      "WebUI.verifyElementText(findTestObject('Object Repository/$1'), '$2')"
    );

    // Evaluate/Execute JavaScript
    katalonCode = katalonCode.replace(
      /await page\.evaluate\((.*?)\);?/gs,
      "WebUI.executeJavaScript('$1', null)"
    );

    // Close browser
    katalonCode = katalonCode.replace(
      /await page\.close\(\);?/g,
      "WebUI.closeBrowser()"
    );

    katalonCode = katalonCode.replace(
      /await browser\.close\(\);?/g,
      "WebUI.closeBrowser()"
    );

    // Handle locator patterns - convert Playwright locators to Katalon test objects
    katalonCode = katalonCode.replace(
      /page\.locator\(['"](.+?)['"]\)/g,
      "findTestObject('Object Repository/$1')"
    );

    // Add imports if not present
    if (katalonCode.includes('WebUI.') && !katalonCode.includes('import')) {
      const imports = [
        "import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI",
        "import com.kms.katalon.core.testobject.TestObject",
        "import com.kms.katalon.core.webui.driver.DriverFactory",
        "import org.openqa.selenium.Keys"
      ].join('\n');

      katalonCode = imports + '\n\n' + katalonCode;
    }

    return katalonCode;
  }

  /**
   * Translates locator-based actions (when using getByRole, getByText, etc.)
   * @param {string} elementDescription - Human-readable element description
   * @param {string} ref - Element reference
   * @returns {string} Katalon test object reference
   */
  translateLocator(elementDescription, ref) {
    // Create a sanitized test object name from the element description
    const objectName = elementDescription
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_')
      .substring(0, 50);

    return `findTestObject('Object Repository/${objectName}')`;
  }

  /**
   * Generate a complete Katalon test case template
   * @param {string} code - The translated Katalon code
   * @param {string} testName - Name of the test case
   * @returns {string} Complete Katalon test case
   */
  generateTestCase(code, testName = 'AutoGeneratedTest') {
    return `import com.kms.katalon.core.webui.keyword.WebUiBuiltInKeywords as WebUI
import com.kms.katalon.core.testobject.TestObject
import com.kms.katalon.core.testobject.ConditionType
import com.kms.katalon.core.webui.driver.DriverFactory
import org.openqa.selenium.Keys

/**
 * Auto-generated Katalon Studio test case
 * Translated from Playwright MCP actions
 */

// Start browser
WebUI.openBrowser('')

try {
    ${code.split('\n').map(line => '    ' + line).join('\n')}
} finally {
    // Cleanup
    WebUI.closeBrowser()
}
`;
  }
}

module.exports = { KatalonTranslator };
