// @ts-check
const { expect } = require('@playwright/test');

/**
 * BaseApi — Base class for all API helper classes.
 * All API helpers MUST extend this class.
 * Common HTTP methods and validation live here.
 *
 * Usage:
 *   class UsersApi extends BaseApi {
 *     constructor(request) { super(request); }
 *     async getUsers() { return this.get('/users'); }
 *   }
 */
class BaseApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    this.request = request;
    this.baseUrl = process.env.API_BASE_URL || 'http://localhost:3000/api';
    this.headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };
    this.timeout = 30000;
  }

  // ─── Authentication ───────────────────────────────────────────

  /**
   * Set Bearer token for authenticated requests.
   * @param {string} token — JWT or access token
   */
  setAuthToken(token) {
    this.headers['Authorization'] = `Bearer ${token}`;
  }

  /**
   * Set API key header for key-based auth.
   * @param {string} key — API key value
   * @param {string} [headerName='X-API-Key'] — header name
   */
  setApiKey(key, headerName = 'X-API-Key') {
    this.headers[headerName] = key;
  }

  /**
   * Login via API and store the auth token.
   * @param {object} [options]
   * @param {string} [options.email] — defaults to process.env.TEST_USER_EMAIL
   * @param {string} [options.password] — defaults to process.env.TEST_USER_PASSWORD
   * @param {string} [options.loginPath='/auth/login'] — login endpoint
   * @returns {Promise<string>} — the auth token
   */
  async loginAndGetToken(options = {}) {
    const email = options.email || process.env.TEST_USER_EMAIL;
    const password = options.password || process.env.TEST_USER_PASSWORD;
    const loginPath = options.loginPath || '/auth/login';

    const response = await this.post(loginPath, { email, password });
    const body = await response.json();

    const token = body.token || body.accessToken || body.access_token;
    if (!token) {
      throw new Error(`Login response did not contain a token. Body: ${JSON.stringify(body)}`);
    }

    this.setAuthToken(token);
    return token;
  }

  /**
   * Clear auth headers (for testing unauthorized access).
   */
  clearAuth() {
    delete this.headers['Authorization'];
    delete this.headers['X-API-Key'];
  }

  // ─── HTTP Methods ─────────────────────────────────────────────

  /**
   * Send a GET request.
   * @param {string} path — endpoint path (e.g., '/users')
   * @param {object} [options]
   * @param {object} [options.params] — query parameters
   * @param {object} [options.headers] — additional headers
   * @param {number} [options.timeout] — request timeout in ms
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async get(path, options = {}) {
    return this.request.get(this._buildUrl(path, options.params), {
      headers: { ...this.headers, ...options.headers },
      timeout: options.timeout || this.timeout,
    });
  }

  /**
   * Send a POST request.
   * @param {string} path — endpoint path
   * @param {object} [data] — request body
   * @param {object} [options]
   * @param {object} [options.headers] — additional headers
   * @param {number} [options.timeout] — request timeout in ms
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async post(path, data, options = {}) {
    return this.request.post(this._buildUrl(path), {
      data,
      headers: { ...this.headers, ...options.headers },
      timeout: options.timeout || this.timeout,
    });
  }

  /**
   * Send a PUT request.
   * @param {string} path — endpoint path
   * @param {object} [data] — request body
   * @param {object} [options]
   * @param {object} [options.headers] — additional headers
   * @param {number} [options.timeout] — request timeout in ms
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async put(path, data, options = {}) {
    return this.request.put(this._buildUrl(path), {
      data,
      headers: { ...this.headers, ...options.headers },
      timeout: options.timeout || this.timeout,
    });
  }

  /**
   * Send a PATCH request.
   * @param {string} path — endpoint path
   * @param {object} [data] — request body (partial update)
   * @param {object} [options]
   * @param {object} [options.headers] — additional headers
   * @param {number} [options.timeout] — request timeout in ms
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async patch(path, data, options = {}) {
    return this.request.patch(this._buildUrl(path), {
      data,
      headers: { ...this.headers, ...options.headers },
      timeout: options.timeout || this.timeout,
    });
  }

  /**
   * Send a DELETE request.
   * @param {string} path — endpoint path
   * @param {object} [options]
   * @param {object} [options.headers] — additional headers
   * @param {number} [options.timeout] — request timeout in ms
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async delete(path, options = {}) {
    return this.request.delete(this._buildUrl(path), {
      headers: { ...this.headers, ...options.headers },
      timeout: options.timeout || this.timeout,
    });
  }

  // ─── Response Validation ──────────────────────────────────────

  /**
   * Assert response has expected HTTP status code.
   * @param {import('@playwright/test').APIResponse} response
   * @param {number} expectedStatus — e.g., 200, 201, 404
   */
  async expectStatus(response, expectedStatus) {
    expect(response.status()).toBe(expectedStatus);
  }

  /**
   * Parse and return JSON body, asserting response is valid JSON.
   * @param {import('@playwright/test').APIResponse} response
   * @returns {Promise<any>} — parsed JSON body
   */
  async expectJsonBody(response) {
    const contentType = response.headers()['content-type'] || '';
    expect(contentType).toContain('application/json');
    return response.json();
  }

  /**
   * Assert response body matches a schema shape.
   * Checks that all expected keys exist and values match expected types.
   * @param {import('@playwright/test').APIResponse} response
   * @param {Object<string, string>} schema — { key: 'type' } map, e.g., { id: 'number', email: 'string' }
   * @returns {Promise<any>} — parsed body
   */
  async expectSchema(response, schema) {
    const body = await response.json();

    for (const [key, expectedType] of Object.entries(schema)) {
      expect(body).toHaveProperty(key);
      if (expectedType === 'array') {
        expect(Array.isArray(body[key])).toBe(true);
      } else {
        expect(typeof body[key]).toBe(expectedType);
      }
    }

    return body;
  }

  /**
   * Assert response body contains expected fields with expected values.
   * @param {import('@playwright/test').APIResponse} response
   * @param {object} expectedFields — { key: value } pairs to match
   * @returns {Promise<any>} — parsed body
   */
  async expectBodyContains(response, expectedFields) {
    const body = await response.json();
    expect(body).toMatchObject(expectedFields);
    return body;
  }

  /**
   * Assert response body is a non-empty array.
   * @param {import('@playwright/test').APIResponse} response
   * @returns {Promise<any[]>} — parsed array body
   */
  async expectArray(response) {
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    return body;
  }

  /**
   * Assert response body is an empty array.
   * @param {import('@playwright/test').APIResponse} response
   * @returns {Promise<any[]>} — parsed empty array
   */
  async expectEmptyArray(response) {
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(0);
    return body;
  }

  /**
   * Assert response contains a pagination structure.
   * @param {import('@playwright/test').APIResponse} response
   * @param {object} [options]
   * @param {number} [options.page] — expected current page
   * @param {number} [options.limit] — expected page size
   * @returns {Promise<any>} — parsed body
   */
  async expectPaginated(response, options = {}) {
    const body = await response.json();

    // Check for common pagination patterns
    const hasData = body.data || body.results || body.items;
    expect(hasData).toBeTruthy();

    if (options.page !== undefined) {
      const page = body.page || body.currentPage;
      expect(page).toBe(options.page);
    }

    return body;
  }

  /**
   * Assert error response has expected structure.
   * @param {import('@playwright/test').APIResponse} response
   * @param {number} expectedStatus — expected error status code
   * @param {string} [expectedMessage] — expected error message substring
   * @returns {Promise<any>} — parsed error body
   */
  async expectError(response, expectedStatus, expectedMessage) {
    expect(response.status()).toBe(expectedStatus);
    const body = await response.json();

    if (expectedMessage) {
      const message = body.message || body.error || body.detail || JSON.stringify(body);
      expect(message).toContain(expectedMessage);
    }

    return body;
  }

  /**
   * Assert the ApiResponse error envelope: { timestamp, code, message, requestId } with no data.
   * @param {import('@playwright/test').APIResponse} response
   * @param {number} expectedStatus — e.g., 400, 401
   * @param {string} expectedCode — the envelope's `code`, e.g., 'VALIDATION_FAILED'
   * @returns {Promise<any>} — parsed error body
   */
  async expectApiError(response, expectedStatus, expectedCode) {
    expect(response.status()).toBe(expectedStatus);
    const body = await response.json();
    expect(body.code).toBe(expectedCode);
    expect(typeof body.message).toBe('string');
    expect(typeof body.requestId).toBe('string');
    expect(body.data).toBeUndefined();
    return body;
  }

  // ─── CRUD Helpers ─────────────────────────────────────────────

  /**
   * Create a resource and return the parsed response body.
   * @param {string} path — resource endpoint (e.g., '/users')
   * @param {object} data — resource data
   * @param {number} [expectedStatus=201] — expected status code
   * @returns {Promise<any>} — created resource
   */
  async create(path, data, expectedStatus = 201) {
    const response = await this.post(path, data);
    await this.expectStatus(response, expectedStatus);
    return response.json();
  }

  /**
   * Read a single resource by ID.
   * @param {string} path — resource endpoint (e.g., '/users')
   * @param {string|number} id — resource ID
   * @param {number} [expectedStatus=200]
   * @returns {Promise<any>} — resource data
   */
  async read(path, id, expectedStatus = 200) {
    const response = await this.get(`${path}/${id}`);
    await this.expectStatus(response, expectedStatus);
    return response.json();
  }

  /**
   * Update a resource by ID (full replacement).
   * @param {string} path — resource endpoint
   * @param {string|number} id — resource ID
   * @param {object} data — updated data
   * @param {number} [expectedStatus=200]
   * @returns {Promise<any>} — updated resource
   */
  async update(path, id, data, expectedStatus = 200) {
    const response = await this.put(`${path}/${id}`, data);
    await this.expectStatus(response, expectedStatus);
    return response.json();
  }

  /**
   * Partially update a resource by ID.
   * @param {string} path — resource endpoint
   * @param {string|number} id — resource ID
   * @param {object} data — partial update data
   * @param {number} [expectedStatus=200]
   * @returns {Promise<any>} — updated resource
   */
  async partialUpdate(path, id, data, expectedStatus = 200) {
    const response = await this.patch(`${path}/${id}`, data);
    await this.expectStatus(response, expectedStatus);
    return response.json();
  }

  /**
   * Delete a resource by ID.
   * @param {string} path — resource endpoint
   * @param {string|number} id — resource ID
   * @param {number} [expectedStatus=200]
   * @returns {Promise<import('@playwright/test').APIResponse>}
   */
  async remove(path, id, expectedStatus = 200) {
    const response = await this.delete(`${path}/${id}`);
    await this.expectStatus(response, expectedStatus);
    return response;
  }

  /**
   * List all resources with optional query params.
   * @param {string} path — resource endpoint
   * @param {object} [params] — query parameters (page, limit, sort, filter)
   * @param {number} [expectedStatus=200]
   * @returns {Promise<any>} — list response
   */
  async list(path, params, expectedStatus = 200) {
    const response = await this.get(path, { params });
    await this.expectStatus(response, expectedStatus);
    return response.json();
  }

  // ─── Utility ──────────────────────────────────────────────────

  /**
   * Build a full URL from base URL + path + optional query params.
   * @param {string} path — endpoint path
   * @param {object} [params] — query parameters
   * @returns {string} — full URL
   * @private
   */
  _buildUrl(path, params) {
    const url = new URL(path, this.baseUrl);

    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) {
          url.searchParams.set(key, String(value));
        }
      }
    }

    return url.toString();
  }

  /**
   * Set a custom header for subsequent requests.
   * @param {string} name — header name
   * @param {string} value — header value
   */
  setHeader(name, value) {
    this.headers[name] = value;
  }

  /**
   * Remove a custom header.
   * @param {string} name — header name to remove
   */
  removeHeader(name) {
    delete this.headers[name];
  }

  /**
   * Get the raw response body as text.
   * @param {import('@playwright/test').APIResponse} response
   * @returns {Promise<string>}
   */
  async getTextBody(response) {
    return response.text();
  }

  /**
   * Get response headers.
   * @param {import('@playwright/test').APIResponse} response
   * @returns {object}
   */
  getResponseHeaders(response) {
    return response.headers();
  }
}

module.exports = { BaseApi };
