# Quick Start Guide

Get started with the Katalon-Playwright MCP wrapper in 3 easy steps!

## Step 1: Install Dependencies

```bash
cd katalon-wrapper
npm install
```

## Step 2: Test the Translator

Run the test suite to see the code translation in action:

```bash
npm test
```

This will show you how Playwright code is translated to Katalon Studio code.

## Step 3: Configure Your MCP Client

### Option A: Use with Claude Code

```bash
claude mcp add playwright-katalon node $(pwd)/cli.js
```

### Option B: Manual Configuration

Add to your MCP configuration file (e.g., `~/.config/claude-code/mcp.json`):

```json
{
  "mcpServers": {
    "playwright-katalon": {
      "command": "node",
      "args": [
        "/full/path/to/katalon-wrapper/cli.js"
      ]
    }
  }
}
```

Replace `/full/path/to/` with the actual absolute path to the katalon-wrapper directory.

## Step 4: Use It!

Start your MCP client (VS Code, Claude Desktop, etc.) and use Playwright automation commands. You'll now get **both** Playwright and Katalon Studio code in the responses!

### Example Interaction

**You:** Navigate to https://katalon.com and click the sign-in button

**Response will include:**

**Playwright Code:**
```javascript
await page.goto('https://katalon.com');
await page.click('#sign-in');
```

**Katalon Studio Code:**
```groovy
WebUI.navigateToUrl('https://katalon.com')
WebUI.click(findTestObject('Object Repository/#sign-in'))
```

## Tips

- All Playwright MCP commands work exactly as before
- Every action now includes Katalon translation
- You can copy either code version to use in your tests
- See `examples/` directory for more advanced usage

## Troubleshooting

**Issue:** `Cannot find module '@playwright/mcp'`

**Solution:** Make sure you ran `npm install` in the katalon-wrapper directory

---

**Issue:** MCP client can't find the server

**Solution:** Ensure you're using the **absolute path** to `cli.js` in your configuration

---

**Issue:** Want to customize translation

**Solution:** Edit `translator.js` to modify how Playwright code is converted to Katalon

## What's Next?

- Read the full [README.md](README.md) for detailed documentation
- Check out [examples/](examples/) for programmatic usage
- Customize the translator to fit your team's coding standards

Happy testing! 🚀
