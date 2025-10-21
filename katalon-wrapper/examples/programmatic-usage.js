/**
 * Example: Programmatic usage of the Katalon-Playwright MCP wrapper
 */

const { createConnection, KatalonTranslator } = require('../index');
const http = require('http');
const { SSEServerTransport } = require('@modelcontextprotocol/sdk/server/sse.js');

// Example 1: Standalone Translator
console.log('Example 1: Using the translator standalone\n');

const translator = new KatalonTranslator();

const playwrightCode = `
await page.goto('https://katalon.com');
await page.fill('#search', 'test automation');
await page.click('button[type="submit"]');
await expect(page).toHaveTitle('Search Results');
`;

const katalonCode = translator.translate(playwrightCode);

console.log('Playwright Code:');
console.log(playwrightCode);
console.log('\nKatalon Studio Code:');
console.log(katalonCode);
console.log('\n' + '='.repeat(80) + '\n');

// Example 2: Create MCP Server with Katalon wrapper
console.log('Example 2: Creating an MCP server with Katalon code generation\n');

async function startServer() {
  const server = http.createServer(async (req, res) => {
    if (req.url === '/mcp') {
      console.log('MCP client connected');

      // Create connection with Katalon wrapper
      const connection = await createConnection({
        browser: {
          launchOptions: {
            headless: true
          }
        }
      });

      // Set up SSE transport
      const transport = new SSEServerTransport('/messages', res);
      await connection.connect(transport);

      console.log('Server started with Katalon code generation enabled');
      console.log('All Playwright actions will generate both Playwright and Katalon code');
    }
  });

  server.listen(8931, () => {
    console.log('MCP server listening on http://localhost:8931/mcp');
    console.log('Configure your MCP client to connect to this endpoint');
  });
}

// Uncomment to run the server example
// startServer();

// Example 3: Generate complete test case
console.log('Example 3: Generate a complete Katalon test case\n');

const testActions = `
WebUI.navigateToUrl('https://katalon.com')
WebUI.setText(findTestObject('Object Repository/#search'), 'test automation')
WebUI.click(findTestObject('Object Repository/button[type="submit"]'))
WebUI.verifyMatch(WebUI.getWindowTitle(), 'Search Results', false)
`;

const completeTestCase = translator.generateTestCase(testActions, 'SearchTest');

console.log('Complete Katalon Test Case:');
console.log(completeTestCase);
console.log('\n' + '='.repeat(80) + '\n');

console.log('Examples complete!');
console.log('See README.md for more information on using the Katalon wrapper.');
