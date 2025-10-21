/**
 * Katalon-Playwright MCP Wrapper
 * Wraps @playwright/mcp to generate both Playwright and Katalon Studio code
 */

const { createConnection: createPlaywrightConnection } = require('@playwright/mcp');
const { KatalonTranslator } = require('./translator');

/**
 * Creates an MCP connection that generates both Playwright and Katalon code
 * @param {import('../config').Config} config - Configuration options
 * @param {() => Promise<import('playwright').BrowserContext>} contextGetter - Optional context getter
 * @returns {Promise<import('@modelcontextprotocol/sdk/server/index.js').Server>}
 */
async function createKatalonConnection(config, contextGetter) {
  // Create the underlying Playwright MCP server
  const server = await createPlaywrightConnection(config, contextGetter);
  const translator = new KatalonTranslator();

  // Store the original setRequestHandler method
  const originalSetRequestHandler = server.setRequestHandler.bind(server);

  // Override setRequestHandler to intercept tool calls
  server.setRequestHandler = (schema, handler) => {
    // If this is the tools/call handler, wrap it
    if (schema === 'tools/call' || schema?.method === 'tools/call') {
      const wrappedHandler = async (request) => {
        // Call the original handler
        const response = await handler(request);

        // Check if the response contains code (Playwright code)
        if (response && response.content) {
          const modifiedContent = response.content.map(item => {
            if (item.type === 'text' && item.text) {
              // Try to extract code blocks from the text
              const codeMatch = item.text.match(/```(?:javascript|typescript)?\n([\s\S]*?)```/);
              if (codeMatch) {
                const playwrightCode = codeMatch[1];
                const katalonCode = translator.translate(playwrightCode);

                // Create enhanced response with both code versions
                const enhancedText = item.text + '\n\n' +
                  '**Katalon Studio Code:**\n```groovy\n' + katalonCode + '\n```';

                return { ...item, text: enhancedText };
              }

              // Also check for inline code patterns
              if (item.text.includes('await page.')) {
                const katalonCode = translator.translate(item.text);
                const enhancedText = item.text + '\n\n' +
                  '**Katalon Studio equivalent:**\n```groovy\n' + katalonCode + '\n```';

                return { ...item, text: enhancedText };
              }
            }
            return item;
          });

          return { ...response, content: modifiedContent };
        }

        return response;
      };

      // Call the original method with the wrapped handler
      return originalSetRequestHandler(schema, wrappedHandler);
    }

    // For other handlers, pass through unchanged
    return originalSetRequestHandler(schema, handler);
  };

  return server;
}

/**
 * Export the translator for standalone use
 */
module.exports = {
  createConnection: createKatalonConnection,
  KatalonTranslator
};
