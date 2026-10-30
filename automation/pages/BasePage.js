// @ts-check
const { expect } = require('@playwright/test');

/**
 * BasePage — Base class for all page objects.
 * All page objects MUST extend this class.
 * Common methods live here — if 2+ pages need it, it belongs in BasePage.
 */
class BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.timeout = 30000;
  }

  // ─── Navigation ───────────────────────────────────────────────

  /**
   * Navigate to a path relative to BASE_URL.
   * @param {string} path — e.g., '/dashboard', '/users'
   * @param {object} [options]
   * @param {number} [options.timeout] — navigation timeout in ms
   */
  async goto(path, options = {}) {
    await this.page.goto(path, {
      waitUntil: 'domcontentloaded',
      timeout: options.timeout || this.timeout,
    });
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Wait for the page to finish loading after navigation.
   * @param {'load'|'domcontentloaded'|'networkidle'} [state='networkidle']
   */
  async waitForPageLoad(state = 'networkidle') {
    await this.page.waitForLoadState(state);
  }

  /**
   * Get the current page URL.
   * @returns {string}
   */
  getCurrentUrl() {
    return this.page.url();
  }

  /**
   * Get the current page title.
   * @returns {Promise<string>}
   */
  async getPageTitle() {
    return this.page.title();
  }

  // ─── Authentication ───────────────────────────────────────────

  /**
   * Login with email and password.
   * Uses process.env defaults if credentials not provided.
   * @param {object} [options]
   * @param {string} [options.email] — defaults to process.env.TEST_USER_EMAIL
   * @param {string} [options.password] — defaults to process.env.TEST_USER_PASSWORD
   * @param {string} [options.loginPath] — defaults to '/login'
   */
  async login(options = {}) {
    const email = options.email || process.env.TEST_USER_EMAIL;
    const password = options.password || process.env.TEST_USER_PASSWORD;
    const loginPath = options.loginPath || '/login';

    await this.goto(loginPath);
    await this.page.getByLabel(/email/i).fill(email);
    await this.page.getByLabel(/password/i).fill(password);
    await this.page.getByRole('button', { name: /log\s*in|sign\s*in|submit/i }).click();
    await this.page.waitForURL('**/*', { waitUntil: 'networkidle' });
  }

  /**
   * Logout from the application.
   * Looks for common logout patterns.
   */
  async logout() {
    // Try avatar/user menu first, then direct logout button
    const userMenu = this.page.locator('[data-testid="user-menu"], [data-testid="avatar"], [data-testid="profile-menu"]').first();
    if (await userMenu.isVisible({ timeout: 3000 }).catch(() => false)) {
      await userMenu.click();
    }
    await this.page.getByRole('menuitem', { name: /log\s*out|sign\s*out/i })
      .or(this.page.getByRole('button', { name: /log\s*out|sign\s*out/i }))
      .or(this.page.locator('[data-testid="logout"]'))
      .first()
      .click();
    await this.waitForPageLoad();
  }

  // ─── Element Interactions ─────────────────────────────────────

  /**
   * Click an element by its test ID.
   * @param {string} testId — data-testid value
   */
  async clickByTestId(testId) {
    await this.page.getByTestId(testId).click();
  }

  /**
   * Click a button by its accessible name.
   * @param {string|RegExp} name — button text or pattern
   */
  async clickButton(name) {
    await this.page.getByRole('button', { name }).click();
  }

  /**
   * Click a link by its accessible name.
   * @param {string|RegExp} name — link text or pattern
   */
  async clickLink(name) {
    await this.page.getByRole('link', { name }).click();
  }

  /**
   * Fill a form field by its label.
   * @param {string|RegExp} label — field label text or pattern
   * @param {string} value — value to fill
   */
  async fillByLabel(label, value) {
    await this.page.getByLabel(label).fill(value);
  }

  /**
   * Fill a form field by its test ID.
   * @param {string} testId — data-testid value
   * @param {string} value — value to fill
   */
  async fillByTestId(testId, value) {
    await this.page.getByTestId(testId).fill(value);
  }

  /**
   * Select a dropdown option by its label.
   * @param {string|RegExp} label — select label
   * @param {string} value — option value to select
   */
  async selectByLabel(label, value) {
    await this.page.getByLabel(label).selectOption(value);
  }

  /**
   * Check or uncheck a checkbox by its label.
   * @param {string|RegExp} label — checkbox label
   * @param {boolean} [checked=true] — whether to check or uncheck
   */
  async toggleCheckbox(label, checked = true) {
    const checkbox = this.page.getByLabel(label);
    if (checked) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  // ─── Form Operations ─────────────────────────────────────────

  /**
   * Fill multiple form fields at once.
   * @param {Object<string, string>} fields — { label: value } map
   */
  async fillForm(fields) {
    for (const [label, value] of Object.entries(fields)) {
      await this.page.getByLabel(label).fill(value);
    }
  }

  /**
   * Submit a form by clicking the submit button.
   * @param {string|RegExp} [buttonName=/submit|save|create|update/i]
   */
  async submitForm(buttonName = /submit|save|create|update/i) {
    await this.page.getByRole('button', { name: buttonName }).click();
  }

  /**
   * Clear a form field by its label.
   * @param {string|RegExp} label — field label
   */
  async clearField(label) {
    await this.page.getByLabel(label).clear();
  }

  // ─── Waiting & API ────────────────────────────────────────────

  /**
   * Wait for a specific API response.
   * @param {string|RegExp} urlPattern — URL pattern to wait for
   * @param {object} [options]
   * @param {number} [options.status] — expected HTTP status (e.g., 200)
   * @param {number} [options.timeout] — timeout in ms
   * @returns {Promise<import('@playwright/test').Response>}
   */
  async waitForApiResponse(urlPattern, options = {}) {
    return this.page.waitForResponse(
      (response) => {
        const urlMatch = typeof urlPattern === 'string'
          ? response.url().includes(urlPattern)
          : urlPattern.test(response.url());
        const statusMatch = options.status ? response.status() === options.status : true;
        return urlMatch && statusMatch;
      },
      { timeout: options.timeout || this.timeout }
    );
  }

  /**
   * Perform an action and wait for a specific API response.
   * @param {Function} action — async function to trigger the API call
   * @param {string|RegExp} urlPattern — URL pattern to wait for
   * @param {object} [options]
   * @param {number} [options.status] — expected HTTP status
   * @returns {Promise<import('@playwright/test').Response>}
   */
  async doAndWaitForApi(action, urlPattern, options = {}) {
    const [response] = await Promise.all([
      this.waitForApiResponse(urlPattern, options),
      action(),
    ]);
    return response;
  }

  /**
   * Wait for navigation to complete after an action.
   * @param {Function} action — async function that triggers navigation
   * @param {string} [urlPattern] — expected URL glob (default: any URL)
   */
  async doAndWaitForNavigation(action, urlPattern = '**/*') {
    await Promise.all([
      this.page.waitForURL(urlPattern, { waitUntil: 'networkidle' }),
      action(),
    ]);
  }

  // ─── Toast / Notification ─────────────────────────────────────

  /**
   * Wait for a toast/notification message and return its text.
   * @param {string|RegExp} [expectedText] — optional text to match
   * @param {object} [options]
   * @param {number} [options.timeout] — timeout in ms (default 10000)
   * @returns {Promise<string>} — the toast message text
   */
  async waitForToast(expectedText, options = {}) {
    const timeout = options.timeout || 10000;
    const toast = this.page.locator(
      '[role="alert"], [data-testid="toast"], .toast-message, .Toastify__toast, .MuiAlert-message, .notification, .snackbar'
    ).first();

    await toast.waitFor({ state: 'visible', timeout });

    if (expectedText) {
      await expect(toast).toContainText(expectedText, { timeout });
    }

    return toast.textContent();
  }

  /**
   * Dismiss all visible toast notifications.
   */
  async dismissToasts() {
    const closeButtons = this.page.locator(
      '[data-testid="toast-close"], .toast-close, .Toastify__close-button, [aria-label="Close"]'
    );
    const count = await closeButtons.count();
    for (let i = 0; i < count; i++) {
      await closeButtons.nth(i).click().catch(() => {});
    }
  }

  // ─── Modal / Dialog ───────────────────────────────────────────

  /**
   * Wait for a modal/dialog to appear.
   * @param {object} [options]
   * @param {number} [options.timeout] — timeout in ms
   * @returns {Promise<import('@playwright/test').Locator>}
   */
  async waitForModal(options = {}) {
    const modal = this.page.locator(
      '[role="dialog"], [data-testid="modal"], .modal.show, .MuiDialog-root'
    ).first();
    await modal.waitFor({ state: 'visible', timeout: options.timeout || this.timeout });
    return modal;
  }

  /**
   * Confirm a dialog by clicking the confirm/OK button.
   * @param {string|RegExp} [buttonName=/confirm|ok|yes|delete|remove/i]
   */
  async confirmDialog(buttonName = /confirm|ok|yes|delete|remove/i) {
    const modal = await this.waitForModal();
    await modal.getByRole('button', { name: buttonName }).click();
  }

  /**
   * Cancel/close a dialog.
   * @param {string|RegExp} [buttonName=/cancel|close|no/i]
   */
  async cancelDialog(buttonName = /cancel|close|no/i) {
    const modal = await this.waitForModal();
    await modal.getByRole('button', { name: buttonName }).click();
  }

  // ─── Table Operations ─────────────────────────────────────────

  /**
   * Get the number of rows in a table (excluding header).
   * @param {string} [testId='data-table'] — table data-testid
   * @returns {Promise<number>}
   */
  async getTableRowCount(testId = 'data-table') {
    const table = this.page.getByTestId(testId);
    await table.waitFor({ state: 'visible' });
    return table.locator('tbody tr').count();
  }

  /**
   * Get text content of a specific table cell.
   * @param {number} row — row index (0-based, excludes header)
   * @param {number} col — column index (0-based)
   * @param {string} [testId='data-table']
   * @returns {Promise<string>}
   */
  async getTableCellText(row, col, testId = 'data-table') {
    return this.page
      .getByTestId(testId)
      .locator(`tbody tr:nth-child(${row + 1}) td:nth-child(${col + 1})`)
      .textContent();
  }

  /**
   * Search within a table/list using a search input.
   * @param {string} searchText — text to search for
   * @param {string} [testId='search-input'] — search input data-testid
   */
  async searchInTable(searchText, testId = 'search-input') {
    await this.page.getByTestId(testId).fill(searchText);
    await this.waitForPageLoad();
  }

  // ─── Screenshots & Debugging ──────────────────────────────────

  /**
   * Take a screenshot with a descriptive name.
   * @param {string} name — screenshot name (without extension)
   * @returns {Promise<Buffer>}
   */
  async takeScreenshot(name) {
    return this.page.screenshot({
      path: `test-results/screenshots/${name}.png`,
      fullPage: true,
    });
  }

  // ─── Assertions (common reusable checks) ──────────────────────

  /**
   * Assert current URL contains a path.
   * @param {string} path — expected path fragment
   */
  async expectUrlContains(path) {
    await expect(this.page).toHaveURL(new RegExp(path));
  }

  /**
   * Assert page has a specific heading.
   * @param {string|RegExp} text — heading text
   * @param {object} [options]
   * @param {number} [options.level] — heading level (1-6)
   */
  async expectHeading(text, options = {}) {
    const heading = options.level
      ? this.page.getByRole('heading', { name: text, level: options.level })
      : this.page.getByRole('heading', { name: text });
    await expect(heading).toBeVisible();
  }

  /**
   * Assert an element by test ID is visible.
   * @param {string} testId — data-testid value
   */
  async expectVisible(testId) {
    await expect(this.page.getByTestId(testId)).toBeVisible();
  }

  /**
   * Assert an element by test ID is NOT visible.
   * @param {string} testId — data-testid value
   */
  async expectNotVisible(testId) {
    await expect(this.page.getByTestId(testId)).not.toBeVisible();
  }

  /**
   * Assert an element contains specific text.
   * @param {string} testId — data-testid value
   * @param {string|RegExp} text — expected text
   */
  async expectText(testId, text) {
    await expect(this.page.getByTestId(testId)).toContainText(text);
  }

  /**
   * Assert a form field has a validation error.
   * @param {string|RegExp} label — field label
   */
  async expectFieldError(label) {
    const field = this.page.getByLabel(label);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
  }

  /**
   * Assert page has no accessibility violations (basic check).
   * Checks for images without alt text and form fields without labels.
   */
  async expectNoBasicA11yIssues() {
    const imagesWithoutAlt = await this.page.locator('img:not([alt])').count();
    expect(imagesWithoutAlt).toBe(0);

    const inputsWithoutLabel = await this.page
      .locator('input:not([aria-label]):not([aria-labelledby]):not([id])')
      .count();
    expect(inputsWithoutLabel).toBe(0);
  }
}

module.exports = { BasePage };
