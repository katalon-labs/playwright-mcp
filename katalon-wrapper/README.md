# Playwright MCP - Katalon Studio Code Generator (POC)

A proof-of-concept wrapper around [@playwright/mcp](https://www.npmjs.com/package/@playwright/mcp) that generates **both** Playwright and Katalon Studio code from browser automation actions.

## Overview

This wrapper enhances the Playwright MCP server by automatically translating all Playwright code snippets into their Katalon Studio equivalents. When you perform browser automation through the MCP interface, you get both code versions - perfect for teams using Katalon Studio or migrating between tools.

## Features

- **Dual Code Generation**: Every action generates both Playwright and Katalon Studio code
- **Easy Updates**: Uses `@playwright/mcp` as a dependency, so you can update Playwright independently
- **Drop-in Replacement**: Works with all existing MCP clients (VS Code, Claude Desktop, etc.)
- **Comprehensive Translation**: Supports navigation, clicks, typing, assertions, and more

## Installation

### From Source (Development)

```bash
cd katalon-wrapper
npm install
```

### Usage as MCP Server

Configure your MCP client to use the Katalon wrapper instead of the standard Playwright MCP:

#### VS Code / Claude Code

```bash
claude mcp add playwright-katalon node /path/to/playwright-mcp/katalon-wrapper/cli.js
```

Or manually edit your MCP configuration:

```json
{
  "mcpServers": {
    "playwright-katalon": {
      "command": "node",
      "args": [
        "/path/to/playwright-mcp/katalon-wrapper/cli.js"
      ]
    }
  }
}
```

#### Claude Desktop

Edit `~/Library/Application Support/Claude/claude_desktop_config.json` (macOS) or equivalent:

```json
{
  "mcpServers": {
    "playwright-katalon": {
      "command": "node",
      "args": [
        "/path/to/playwright-mcp/katalon-wrapper/cli.js"
      ]
    }
  }
}
```

## Code Translation Examples

### Navigation

**Playwright:**
```javascript
await page.goto('https://example.com');
```

**Katalon Studio:**
```groovy
WebUI.navigateToUrl('https://example.com')
```

### Click Actions

**Playwright:**
```javascript
await page.click('#submit-button');
```

**Katalon Studio:**
```groovy
WebUI.click(findTestObject('Object Repository/#submit-button'))
```

### Form Filling

**Playwright:**
```javascript
await page.fill('#username', 'testuser');
```

**Katalon Studio:**
```groovy
WebUI.setText(findTestObject('Object Repository/#username'), 'testuser')
```

### Assertions

**Playwright:**
```javascript
await expect(page).toHaveTitle('Home Page');
```

**Katalon Studio:**
```groovy
WebUI.verifyMatch(WebUI.getWindowTitle(), 'Home Page', false)
```

### Dropdown Selection

**Playwright:**
```javascript
await page.selectOption('#country', 'USA');
```

**Katalon Studio:**
```groovy
WebUI.selectOptionByValue(findTestObject('Object Repository/#country'), 'USA', false)
```

## How It Works

The wrapper intercepts responses from the Playwright MCP server and:

1. Detects Playwright code in the response
2. Translates it to Katalon Studio syntax using pattern matching
3. Appends the Katalon version to the response
4. Returns both code versions to the client

### Architecture

```
MCP Client (VS Code, Claude, etc.)
        ↓
Katalon Wrapper (this package)
        ↓
@playwright/mcp (Playwright MCP Server)
        ↓
Playwright Browser Automation
```

## Supported Actions

The translator currently supports:

- ✅ Navigation (`goto`, `goBack`)
- ✅ Clicks (`click`, `dblclick`)
- ✅ Text input (`fill`, `type`)
- ✅ Dropdowns (`selectOption`)
- ✅ Hover actions (`hover`)
- ✅ Keyboard input (`press`, `keyboard.press`)
- ✅ Wait actions (`waitForTimeout`, `waitForSelector`)
- ✅ Screenshots (`screenshot`)
- ✅ Assertions (`expect().toHaveTitle`, `toBeVisible`, etc.)
- ✅ JavaScript execution (`evaluate`)
- ✅ Browser control (`close`)

## Programmatic Usage

You can also use the wrapper programmatically:

```javascript
const { createConnection, KatalonTranslator } = require('./katalon-wrapper');

// Create a Katalon-enhanced MCP server
const server = await createConnection({
  browser: {
    launchOptions: { headless: true }
  }
});

// Or use the translator standalone
const translator = new KatalonTranslator();
const katalonCode = translator.translate("await page.goto('https://example.com');");
console.log(katalonCode);
// Output: WebUI.navigateToUrl('https://example.com')
```

## Configuration

The wrapper accepts all the same configuration options as @playwright/mcp. See the [Playwright MCP documentation](https://github.com/microsoft/playwright-mcp#configuration) for details.

Example with custom browser:

```json
{
  "mcpServers": {
    "playwright-katalon": {
      "command": "node",
      "args": [
        "/path/to/katalon-wrapper/cli.js",
        "--browser",
        "firefox",
        "--headless"
      ]
    }
  }
}
```

## Limitations

This is a **proof-of-concept** with the following limitations:

- Translation is pattern-based, not AST-based
- Complex locators may not translate perfectly
- Custom Playwright methods may not have Katalon equivalents
- Test Object Repository references are generated, but objects must be created manually in Katalon Studio

## Future Enhancements

Potential improvements for a production version:

- AST-based translation for more accurate code conversion
- Automatic Test Object creation for Katalon
- Support for custom locator strategies
- Katalon API method mappings
- Bi-directional translation (Katalon → Playwright)
- Configuration options to choose output format

## Development

### Project Structure

```
katalon-wrapper/
├── cli.js              # CLI entry point
├── index.js            # Main wrapper implementation
├── translator.js       # Playwright to Katalon translator
├── package.json        # Dependencies and metadata
├── README.md           # This file
└── examples/           # Usage examples
```

### Testing

Create a simple test:

```bash
node cli.js --help
```

Or use with an MCP client and verify that responses contain both Playwright and Katalon code.

## Contributing

This is a proof-of-concept. Suggestions and improvements are welcome!

## License

Apache-2.0 (same as Playwright MCP)

## Credits

Built on top of:
- [@playwright/mcp](https://github.com/microsoft/playwright-mcp) by Microsoft
- [Playwright](https://playwright.dev) by Microsoft
- [Katalon Studio](https://katalon.com) by Katalon

## Support

For issues with:
- The wrapper itself: Open an issue in this repository
- Playwright MCP: See the [Playwright MCP repository](https://github.com/microsoft/playwright-mcp)
- Katalon Studio: See [Katalon documentation](https://docs.katalon.com)
