// @ts-check
const { test, expect } = require('@playwright/test');
const { AuthApi } = require('../../api/AuthApi');
const { TestData } = require('../../fixtures/test-data');

/**
 * Ecura Health API — Auth endpoints (Swagger tag "Auth")
 *   POST /api/v1/auth/login
 *   POST /api/v1/auth/login/verify-code
 *   POST /api/v1/auth/refresh
 *   POST /api/v1/auth/logout
 *   GET  /api/v1/auth/me
 *
 * Signed-in flows use the Super Admin account (TEST_ADMIN_EMAIL / TEST_ADMIN_PASSWORD / TEST_ADMIN_OTP).
 * Failed-login tests use an unregistered example.com address so the shared admin
 * account never reaches the lockout limit (5 wrong passwords in 15 minutes).
 */

// The browser projects in playwright.config.js also match this file; run it only in the `api` project.
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== 'api', 'API-only spec: run with --project=api');
});

const admin = {
  email: process.env.TEST_ADMIN_EMAIL || '',
  password: process.env.TEST_ADMIN_PASSWORD || '',
  code: process.env.TEST_ADMIN_OTP || '',
};
const hasAdmin = Boolean(admin.email && admin.password && admin.code);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

test.describe('Auth API — sign-in validation', () => {
  test('should return VALIDATION_FAILED with field errors when email and password are missing @regression', async ({ request }) => {
    const api = new AuthApi(request);
    const body = await api.expectApiError(await api.login({}), 400, 'VALIDATION_FAILED');
    expect(Object.keys(body.fieldErrors)).toEqual(expect.arrayContaining(['email', 'password']));
  });

  test('should return VALIDATION_FAILED when email format is invalid @regression', async ({ request }) => {
    const api = new AuthApi(request);
    const { password } = TestData.unregisteredCredentials();
    const body = await api.expectApiError(await api.login({ email: 'plaintext', password }), 400, 'VALIDATION_FAILED');
    expect(body.fieldErrors).toHaveProperty('email');
  });

  test('should return BAD_REQUEST when the body is not valid JSON @regression', async ({ request }) => {
    const api = new AuthApi(request);
    await api.expectApiError(await api.loginRaw('{"email":'), 400, 'BAD_REQUEST');
  });

  test('should return INVALID_CREDENTIALS without tokens when the account does not exist @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    await api.expectApiError(await api.login(TestData.unregisteredCredentials()), 401, 'INVALID_CREDENTIALS');
  });

  test('should return VALIDATION_FAILED when the verification code is not 6 digits @regression', async ({ request }) => {
    const api = new AuthApi(request);
    const creds = TestData.unregisteredCredentials();
    const body = await api.expectApiError(await api.verifyCode({ ...creds, code: '12ab' }), 400, 'VALIDATION_FAILED');
    expect(body.fieldErrors).toHaveProperty('code');
  });

  test('should return INVALID_CREDENTIALS when verifying a code for an account that does not exist @critical', async ({ request }) => {
    const api = new AuthApi(request);
    const creds = TestData.unregisteredCredentials();
    await api.expectApiError(await api.verifyCode({ ...creds, code: TestData.verificationCode() }), 401, 'INVALID_CREDENTIALS');
  });
});

test.describe('Auth API — token validation', () => {
  test('should return UNAUTHORIZED when /me is called without a token @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    await api.expectApiError(await api.me(), 401, 'UNAUTHORIZED');
  });

  test('should return UNAUTHORIZED when /me is called with a malformed token @critical', async ({ request }) => {
    const api = new AuthApi(request);
    api.setAuthToken('not-a-real-token');
    await api.expectApiError(await api.me(), 401, 'UNAUTHORIZED');
  });

  test('should return VALIDATION_FAILED when refresh is called without a refresh token @regression', async ({ request }) => {
    const api = new AuthApi(request);
    const body = await api.expectApiError(await api.refresh(), 400, 'VALIDATION_FAILED');
    expect(body.fieldErrors).toHaveProperty('refreshToken');
  });

  test('should reject refresh with 401 when the refresh token is invalid @critical', async ({ request }) => {
    const api = new AuthApi(request);
    await api.expectApiError(await api.refresh('not-a-real-refresh-token'), 401, 'INVALID_CREDENTIALS');
  });

  test('should reject logout with 401 when the refresh token is invalid @regression', async ({ request }) => {
    const api = new AuthApi(request);
    await api.expectApiError(await api.logout('not-a-real-refresh-token'), 401, 'INVALID_CREDENTIALS');
  });
});

test.describe('Auth API — signed-in session (Super Admin)', () => {
  // One pending 2FA challenge per account: parallel logins as the same user consume each
  // other's challenge (INVALID_TWO_FACTOR_CODE), so these tests run one after another.
  // Anything else signing in as TEST_ADMIN_EMAIL at the same moment (e.g. the UI setup) can still clash.
  test.describe.configure({ mode: 'default' });
  test.skip(!hasAdmin, 'TEST_ADMIN_EMAIL, TEST_ADMIN_PASSWORD and TEST_ADMIN_OTP must be set in .env');

  test('should require a second step with no tokens when a provider-portal user logs in @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    const response = await api.login({ email: admin.email, password: admin.password });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.code).toBe('TWO_FACTOR_CODE_SENT');
    expect(body.data.twoFactorRequired).toBe(true);
    expect(['EMAIL', 'SMS']).toContain(body.data.contactChannel);
    expect(body.data.accessToken).toBeUndefined();
    expect(body.data.refreshToken).toBeUndefined();
  });

  test('should return Bearer tokens when the verification code is correct @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    expect((await api.login({ email: admin.email, password: admin.password })).status()).toBe(200);
    const response = await api.verifyCode(admin);
    expect(response.status()).toBe(200);
    const body = await response.json();
    try {
      expect(body.code).toBe('OK');
      expect(body.data).toMatchObject({ twoFactorRequired: false, tokenType: 'Bearer' });
      expect(body.data.accessToken).toEqual(expect.any(String));
      expect(body.data.refreshToken).toEqual(expect.any(String));
      expect(body.data.accessTokenExpiresInSeconds).toBeGreaterThan(0);
      expect(body.data.refreshTokenExpiresInSeconds).toBeGreaterThan(0);
    } finally {
      if (body.data && body.data.refreshToken) await api.logout(body.data.refreshToken);
    }
  });

  test('should return the signed-in user with the SUPER_ADMIN role when /me is called with a valid token @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    const tokens = await api.signIn(admin);
    try {
      const response = await api.me();
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.code).toBe('OK');
      expect(body.data.email.toLowerCase()).toBe(admin.email.toLowerCase());
      expect(body.data.userUuid).toMatch(UUID);
      expect(body.data.roles).toContain('SUPER_ADMIN');
    } finally {
      await api.logout(tokens.refreshToken);
    }
  });

  test('should issue a new working token pair when a valid refresh token is used @critical', async ({ request }) => {
    const api = new AuthApi(request);
    const first = await api.signIn(admin);
    let latestRefresh = first.refreshToken;
    try {
      const response = await api.refresh(first.refreshToken);
      expect(response.status()).toBe(200);
      const body = await response.json();
      expect(body.code).toBe('OK');
      expect(body.data.accessToken).toEqual(expect.any(String));
      expect(body.data.refreshToken).not.toBe(first.refreshToken);
      latestRefresh = body.data.refreshToken;

      api.setAuthToken(body.data.accessToken);
      expect((await api.me()).status()).toBe(200);
    } finally {
      await api.logout(latestRefresh);
    }
  });

  test('should reject a refresh token with 401 when it was already used for a refresh @critical', async ({ request }) => {
    // Known gap ECURA-491 (found 2026-12-03 on QA): the old refresh token still returns 200 after rotation.
    // test.fail() keeps the suite green while the gap is open and flags when it gets fixed.
    // Setup steps are asserted first so a setup error shows where it broke.
    test.fail(true, 'ECURA-491: QA accepts a refresh token after it was rotated (refresh-token reuse not revoked)');
    const api = new AuthApi(request);
    const first = await api.signIn(admin);
    let latestRefresh = first.refreshToken;
    try {
      const rotatedResponse = await api.refresh(first.refreshToken);
      expect(rotatedResponse.status(), 'setup: first refresh').toBe(200);
      const rotated = await rotatedResponse.json();
      expect(rotated.data.refreshToken, 'setup: rotated refresh token').toEqual(expect.any(String));
      latestRefresh = rotated.data.refreshToken;

      const reuse = await api.refresh(first.refreshToken);
      expect(reuse.status(), 'reused refresh token must be rejected').toBe(401);
    } finally {
      await api.logout(latestRefresh);
    }
  });

  test('should end the session so the tokens stop working when the user logs out @critical @smoke', async ({ request }) => {
    const api = new AuthApi(request);
    const tokens = await api.signIn(admin);
    const response = await api.logout(tokens.refreshToken);
    expect(response.status()).toBe(200);
    expect((await response.json()).code).toBe('OK');

    // Refresh is a public endpoint: send it without the (revoked) Bearer header so the
    // refresh-token check itself is what rejects it.
    api.clearAuth();
    await api.expectApiError(await api.refresh(tokens.refreshToken), 401, 'INVALID_CREDENTIALS');
    api.setAuthToken(tokens.accessToken);
    await api.expectApiError(await api.me(), 401, 'UNAUTHORIZED');
  });
});
