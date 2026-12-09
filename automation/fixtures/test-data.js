// @ts-check
const { faker } = require('@faker-js/faker');

/**
 * TestDataFactory — Centralized test data generation using Faker.js.
 * All test data MUST come from here — NEVER hardcode data in test specs.
 *
 * Usage:
 *   const { TestData } = require('../fixtures/test-data');
 *   const user = TestData.user();
 *   const invalidEmails = TestData.invalidEmails();
 */

const TestData = {
  // ─── User Data ──────────────────────────────────────────────

  /**
   * Generate a valid user with random data.
   * @param {object} [overrides] — override specific fields
   * @returns {{ firstName: string, lastName: string, fullName: string, email: string, password: string, phone: string }}
   */
  user(overrides = {}) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return {
      firstName,
      lastName,
      fullName: `${firstName} ${lastName}`,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      password: faker.internet.password({ length: 12, memorable: false }),
      phone: faker.phone.number(),
      ...overrides,
    };
  },

  /**
   * Generate admin user credentials.
   * @param {object} [overrides]
   */
  adminUser(overrides = {}) {
    return this.user({
      email: `admin+${faker.string.alphanumeric(6)}@test.com`,
      ...overrides,
    });
  },

  /**
   * Credentials for an account that does not exist (reserved example.com domain).
   * Use for failed-login tests so shared accounts never reach the lockout limit.
   * @returns {{ email: string, password: string }}
   */
  unregisteredCredentials() {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    return {
      email: faker.internet.email({ firstName, lastName, provider: 'example.com' }).toLowerCase(),
      password: faker.internet.password({ length: 14, memorable: false, prefix: 'Aa1!' }),
    };
  },

  /**
   * A well-formed 6-digit verification code (not a real one).
   * @returns {string}
   */
  verificationCode() {
    return faker.string.numeric({ length: 6, allowLeadingZeros: true });
  },

  // ─── Authentication Data ──────────────────────────────────────

  /**
   * Invalid email formats for negative testing.
   * @returns {string[]}
   */
  invalidEmails() {
    return [
      'plaintext',
      '@no-local-part.com',
      'user@',
      'user@.com',
      'user@domain..com',
      'user space@domain.com',
      '',
    ];
  },

  /**
   * Weak/invalid passwords for negative testing.
   * @returns {string[]}
   */
  invalidPasswords() {
    return [
      '',           // empty
      'short',      // too short
      '12345678',   // numbers only
      'abcdefgh',   // lowercase only
      'ABCDEFGH',   // uppercase only
      'password',   // common password
    ];
  },

  /**
   * Valid login credentials from environment.
   * @returns {{ email: string, password: string }}
   */
  validCredentials() {
    return {
      email: process.env.TEST_USER_EMAIL || '',
      password: process.env.TEST_USER_PASSWORD || '',
    };
  },

  // ─── Form Data ────────────────────────────────────────────────

  /**
   * Generate an address.
   * @param {object} [overrides]
   */
  address(overrides = {}) {
    return {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state(),
      zipCode: faker.location.zipCode(),
      country: faker.location.country(),
      ...overrides,
    };
  },

  /**
   * Generate a company/organization.
   * @param {object} [overrides]
   */
  company(overrides = {}) {
    return {
      name: faker.company.name(),
      industry: faker.company.buzzPhrase(),
      website: faker.internet.url(),
      phone: faker.phone.number(),
      ...overrides,
    };
  },

  /**
   * Generate a product item.
   * @param {object} [overrides]
   */
  product(overrides = {}) {
    return {
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: parseFloat(faker.commerce.price()),
      category: faker.commerce.department(),
      sku: faker.string.alphanumeric(8).toUpperCase(),
      ...overrides,
    };
  },

  // ─── Text Data ────────────────────────────────────────────────

  /**
   * Generate text of specific lengths for boundary testing.
   * @param {number} length — exact character count
   * @returns {string}
   */
  textOfLength(length) {
    return faker.string.alpha(length);
  },

  /**
   * Generate a short description or note.
   * @param {number} [sentences=2]
   * @returns {string}
   */
  description(sentences = 2) {
    return faker.lorem.sentences(sentences);
  },

  // ─── Search & Filter Data ─────────────────────────────────────

  /**
   * Common search terms for testing search functionality.
   * @returns {{ valid: string, noResults: string, specialChars: string, sqlInjection: string, xss: string }}
   */
  searchTerms() {
    return {
      valid: faker.lorem.word(),
      noResults: 'zzzznonexistent9999',
      specialChars: '!@#$%^&*()',
      sqlInjection: "'; DROP TABLE users; --",
      xss: '<script>alert("xss")</script>',
    };
  },

  // ─── Date Data ────────────────────────────────────────────────

  /**
   * Generate dates for testing.
   * @returns {{ past: Date, future: Date, today: Date, formatted: { past: string, future: string, today: string } }}
   */
  dates() {
    const today = new Date();
    const past = faker.date.past();
    const future = faker.date.future();
    return {
      past,
      future,
      today,
      formatted: {
        past: past.toISOString().split('T')[0],
        future: future.toISOString().split('T')[0],
        today: today.toISOString().split('T')[0],
      },
    };
  },

  // ─── Numeric Data ─────────────────────────────────────────────

  /**
   * Boundary values for numeric input testing.
   * @param {object} [options]
   * @param {number} [options.min=0]
   * @param {number} [options.max=1000]
   * @returns {{ belowMin: number, atMin: number, valid: number, atMax: number, aboveMax: number, negative: number, zero: number, decimal: number }}
   */
  numericBoundaries(options = {}) {
    const min = options.min ?? 0;
    const max = options.max ?? 1000;
    return {
      belowMin: min - 1,
      atMin: min,
      valid: Math.floor((min + max) / 2),
      atMax: max,
      aboveMax: max + 1,
      negative: -1,
      zero: 0,
      decimal: parseFloat((min + (max - min) * 0.5).toFixed(2)),
    };
  },

  // ─── File Data ────────────────────────────────────────────────

  /**
   * File metadata for upload testing.
   * @returns {{ validImage: object, validPdf: object, tooLarge: object, invalidType: object }}
   */
  fileUpload() {
    return {
      validImage: { name: 'test-image.png', mimeType: 'image/png', size: '100KB' },
      validPdf: { name: 'test-document.pdf', mimeType: 'application/pdf', size: '500KB' },
      tooLarge: { name: 'large-file.zip', mimeType: 'application/zip', size: '100MB' },
      invalidType: { name: 'malicious.exe', mimeType: 'application/x-msdownload', size: '1MB' },
    };
  },

  // ─── Utilities ────────────────────────────────────────────────

  /**
   * Generate a unique ID suffix for test isolation.
   * @returns {string} — e.g., 'a1b2c3d4'
   */
  uniqueId() {
    return faker.string.alphanumeric(8).toLowerCase();
  },

  /**
   * Generate a unique email for test isolation.
   * @returns {string} — e.g., 'test+a1b2c3d4@automation.test'
   */
  uniqueEmail() {
    return `test+${this.uniqueId()}@automation.test`;
  },

  /**
   * Generate a timestamp string.
   * @returns {string} — e.g., '20240115_143022'
   */
  timestamp() {
    return new Date().toISOString().replace(/[-:T]/g, '').slice(0, 15);
  },
};

module.exports = { TestData };
