// @ts-check
const { BaseApi } = require('./BaseApi');

// Absolute path: API_BASE_URL must be the API host root (e.g. https://api.qa.ecurahealth.com).
const AUTH = '/api/v1/auth';

/**
 * AuthApi — Ecura Health "Auth" endpoints (Swagger tag "Auth").
 * Provider-portal users sign in in two steps: /login returns twoFactorRequired=true,
 * then /login/verify-code returns the tokens.
 */
class AuthApi extends BaseApi {
  /**
   * @param {import('@playwright/test').APIRequestContext} request
   */
  constructor(request) {
    super(request);
  }

  /** @param {{ email?: string, password?: string }} body */
  async login(body) {
    return this.post(`${AUTH}/login`, body);
  }

  /** @param {{ email?: string, password?: string, code?: string }} body */
  async verifyCode(body) {
    return this.post(`${AUTH}/login/verify-code`, body);
  }

  /** @param {string} [refreshToken] */
  async refresh(refreshToken) {
    return this.post(`${AUTH}/refresh`, refreshToken === undefined ? {} : { refreshToken });
  }

  /** @param {string} [refreshToken] */
  async logout(refreshToken) {
    return this.post(`${AUTH}/logout`, refreshToken === undefined ? {} : { refreshToken });
  }

  async me() {
    return this.get(`${AUTH}/me`);
  }

  /**
   * Send raw (non-JSON) text to the login endpoint.
   * @param {string} text
   */
  async loginRaw(text) {
    return this.request.post(this._buildUrl(`${AUTH}/login`), {
      data: text,
      headers: { ...this.headers },
      timeout: this.timeout,
    });
  }

  /**
   * Full two-step sign-in. Returns the token data and sets the Bearer header.
   * @param {{ email: string, password: string, code: string }} creds
   * @returns {Promise<{ accessToken: string, refreshToken: string, accessTokenExpiresInSeconds: number, refreshTokenExpiresInSeconds: number, tokenType: string }>}
   */
  async signIn({ email, password, code }) {
    const first = await this.login({ email, password });
    const firstBody = await first.json();
    if (first.status() !== 200) {
      throw new Error(`Login step failed: ${first.status()} ${firstBody.code}`);
    }
    let data = firstBody.data;
    if (data && data.twoFactorRequired) {
      const second = await this.verifyCode({ email, password, code });
      const secondBody = await second.json();
      if (second.status() !== 200) {
        throw new Error(`Verify-code step failed: ${second.status()} ${secondBody.code}`);
      }
      data = secondBody.data;
    }
    if (!data || !data.accessToken) {
      throw new Error('Sign-in did not return an access token');
    }
    this.setAuthToken(data.accessToken);
    return data;
  }
}

module.exports = { AuthApi };
