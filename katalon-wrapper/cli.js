#!/usr/bin/env node
/**
 * CLI entry point for Katalon-Playwright MCP Wrapper
 * This uses the Playwright MCP CLI but wraps it to add Katalon code generation
 */

const { program } = require('playwright-core/lib/utilsBundle');
const { decorateCommand } = require('playwright/lib/mcp/program');
const path = require('path');

// Override the createConnection function to use our wrapper
const originalRequire = require('module').prototype.require;
require('module').prototype.require = function(id) {
  if (id === 'playwright/lib/mcp/index' || id === 'playwright/lib/mcp') {
    // Return our wrapper instead
    return require('./index');
  }
  return originalRequire.apply(this, arguments);
};

const packageJSON = {
  name: '@playwright/mcp-katalon',
  version: '1.0.0-poc',
  description: 'Playwright MCP wrapper with Katalon Studio code generation'
};

const p = program
  .version('Version ' + packageJSON.version)
  .name('Playwright MCP (Katalon Wrapper)')
  .description('MCP server that generates both Playwright and Katalon Studio code');

decorateCommand(p, packageJSON.version);

void program.parseAsync(process.argv);
