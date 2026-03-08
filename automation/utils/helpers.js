// @ts-check
const { expect } = require('@playwright/test');

/**
 * Shared test helpers and utilities.
 * Common assertion helpers and utility functions used across test specs.
 *
 * Usage:
 *   const { Helpers } = require('../utils/helpers');
 *   await Helpers.retry(() => page.click('#btn'), { retries: 3 });
 */

const Helpers = {
  // ─── Retry & Resilience ───────────────────────────────────────

  /**
   * Retry an async operation with configurable attempts and delay.
   * Use for flaky operations like network-dependent actions.
   * @param {Function} fn — async function to retry
   * @param {object} [options]
   * @param {number} [options.retries=3] — number of retry attempts
   * @param {number} [options.delay=1000] — delay between retries in ms
   * @param {string} [options.description='operation'] — for error messages
   * @returns {Promise<any>}
   */
  async retry(fn, options = {}) {
    const { retries = 3, delay = 1000, description = 'operation' } = options;
    let lastError;

    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (attempt < retries) {
          await new Promise((r) => setTimeout(r, delay));
        }
      }
    }

    throw new Error(
      `${description} failed after ${retries} attempts: ${lastError.message}`
    );
  },

  // ─── API Response Helpers ─────────────────────────────────────

  /**
   * Wait for and validate an API response.
   * @param {import('@playwright/test').Page} page
   * @param {string|RegExp} urlPattern — API endpoint pattern
   * @param {object} [options]
   * @param {string} [options.method] — expected HTTP method
   * @param {number} [options.status=200] — expected status code
   * @param {number} [options.timeout=30000] — timeout in ms
   * @returns {Promise<{ status: number, body: any, headers: object }>}
   */
  async waitForApiResponse(page, urlPattern, options = {}) {
    const { method, status = 200, timeout = 30000 } = options;

    const response = await page.waitForResponse(
      (res) => {
        const urlMatch = typeof urlPattern === 'string'
          ? res.url().includes(urlPattern)
          : urlPattern.test(res.url());
        const methodMatch = method
          ? res.request().method() === method.toUpperCase()
          : true;
        return urlMatch && methodMatch;
      },
      { timeout }
    );

    expect(response.status()).toBe(status);

    let body = null;
    try {
      body = await response.json();
    } catch {
      body = await response.text();
    }

    return {
      status: response.status(),
      body,
      headers: response.headers(),
    };
  },

  // ─── Data Comparison ─────────────────────────────────────────

  /**
   * Compare two objects and return the differences.
   * Useful for asserting partial updates.
   * @param {object} before — original object
   * @param {object} after — updated object
   * @returns {object} — fields that changed: { field: { before, after } }
   */
  diffObjects(before, after) {
    const changes = {};
    const allKeys = new Set([...Object.keys(before), ...Object.keys(after)]);

    for (const key of allKeys) {
      if (JSON.stringify(before[key]) !== JSON.stringify(after[key])) {
        changes[key] = { before: before[key], after: after[key] };
      }
    }

    return changes;
  },

  // ─── Test Isolation ───────────────────────────────────────────

  /**
   * Generate a unique test identifier for data isolation.
   * Prefixes with 'test_' and timestamp for easy cleanup.
   * @param {string} [prefix='test'] — identifier prefix
   * @returns {string} — e.g., 'test_1705312222_a1b2c3'
   */
  uniqueId(prefix = 'test') {
    const ts = Date.now().toString(36);
    const rand = Math.random().toString(36).slice(2, 8);
    return `${prefix}_${ts}_${rand}`;
  },

  // ─── Clipboard ────────────────────────────────────────────────

  /**
   * Read text from the clipboard (requires browser permissions).
   * @param {import('@playwright/test').Page} page
   * @returns {Promise<string>}
   */
  async readClipboard(page) {
    return page.evaluate(() => navigator.clipboard.readText());
  },

  // ─── Download Handling ────────────────────────────────────────

  /**
   * Trigger a download and return the downloaded file info.
   * @param {import('@playwright/test').Page} page
   * @param {Function} triggerAction — async function that triggers the download
   * @returns {Promise<{ suggestedFilename: string, path: string }>}
   */
  async handleDownload(page, triggerAction) {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      triggerAction(),
    ]);
    const path = await download.path();
    return {
      suggestedFilename: download.suggestedFilename(),
      path,
    };
  },

  // ─── Soft Assertions ─────────────────────────────────────────

  /**
   * Collect multiple assertion results without stopping on first failure.
   * Reports all failures at the end.
   * @param {Function[]} assertions — array of async assertion functions
   * @returns {Promise<{ passed: number, failed: number, errors: string[] }>}
   */
  async softAssert(assertions) {
    const errors = [];
    let passed = 0;

    for (const assertion of assertions) {
      try {
        await assertion();
        passed++;
      } catch (error) {
        errors.push(error.message);
      }
    }

    if (errors.length > 0) {
      throw new Error(
        `Soft assertion failures (${errors.length}/${assertions.length}):\n` +
          errors.map((e, i) => `  ${i + 1}. ${e}`).join('\n')
      );
    }

    return { passed, failed: errors.length, errors };
  },

  // ─── Console & Network Monitoring ─────────────────────────────

  /**
   * Collect browser console errors during a test.
   * Call at start of test, check results at end.
   * @param {import('@playwright/test').Page} page
   * @returns {{ getErrors: () => string[], hasErrors: () => boolean }}
   */
  collectConsoleErrors(page) {
    const errors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    page.on('pageerror', (error) => {
      errors.push(error.message);
    });

    return {
      getErrors: () => [...errors],
      hasErrors: () => errors.length > 0,
    };
  },

  /**
   * Collect failed network requests during a test.
   * @param {import('@playwright/test').Page} page
   * @returns {{ getFailures: () => Array<{ url: string, status: number, method: string }>, hasFailures: () => boolean }}
   */
  collectNetworkFailures(page) {
    const failures = [];

    page.on('response', (response) => {
      if (response.status() >= 400) {
        failures.push({
          url: response.url(),
          status: response.status(),
          method: response.request().method(),
        });
      }
    });

    return {
      getFailures: () => [...failures],
      hasFailures: () => failures.length > 0,
    };
  },

  // ─── Formatting ───────────────────────────────────────────────

  /**
   * Format a date to a locale-specific string for assertion.
   * @param {Date} date
   * @param {string} [locale='en-US']
   * @returns {string}
   */
  formatDate(date, locale = 'en-US') {
    return new Intl.DateTimeFormat(locale).format(date);
  },

  /**
   * Format a number as currency for assertion.
   * @param {number} amount
   * @param {string} [currency='USD']
   * @param {string} [locale='en-US']
   * @returns {string}
   */
  formatCurrency(amount, currency = 'USD', locale = 'en-US') {
    return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
  },
};

module.exports = { Helpers };
