'use strict';
// Secret redaction for everything the Automator CLI writes or prints. Two layers: the literal values of
// secret-looking keys in automation/.env (never printed, only matched), plus generic token patterns.
const fs = require('fs');

const SECRET_KEY = /(PASS(WORD)?|TOKEN|SECRET|API_?KEY|WEBHOOK|_EMAIL$|COOKIE|SESSION)/i;
const SECRET_PARAM =
  /([?&#](?:[^=&#]*(?:token|code|otp|pass(?:word)?|secret|key|sig|session|auth)[^=&#]*)=)[^&#\s]*/gi;

function readEnvFile(file) {
  const out = {};
  if (!file || !fs.existsSync(file)) return out;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*)\s*$/i);
    if (!m) continue;
    const v = m[2].trim();
    // Quoted values keep '#'; unquoted values drop an inline " # comment".
    out[m[1]] = /^(["']).*\1$/.test(v) ? v.slice(1, -1) : v.replace(/\s+#.*$/, '');
  }
  return out;
}

// Literal values to scrub: secret-looking keys from the .env file(s) and process.env (length >= 4).
function secretValues(envFiles = [], env = process.env) {
  const vals = new Set();
  const take = (k, v) => {
    if (SECRET_KEY.test(k) && v && String(v).length >= 4) vals.add(String(v));
  };
  for (const f of envFiles) for (const [k, v] of Object.entries(readEnvFile(f))) take(k, v);
  for (const [k, v] of Object.entries(env || {})) take(k, v);
  return [...vals].sort((a, b) => b.length - a.length);
}

function makeRedactor(values = []) {
  return function redact(text) {
    let s = String(text ?? '');
    for (const v of values) s = s.split(v).join('[redacted]');
    return s
      .replace(/eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{8,}/g, '[redacted-jwt]')
      .replace(/\b(Bearer|Basic)\s+[\w.~+/=-]+/gi, '$1 [redacted]')
      .replace(
        /("?(?:password|passwd|secret|token|apiKey|api_key)"?\s*[:=]\s*)("[^"]*"|'[^']*'|[^\s,}&]+)/gi,
        '$1[redacted]'
      )
      .replace(SECRET_PARAM, '$1[redacted]');
  };
}

// Deep-redact every string in a JSON-able value.
function redactDeep(value, redact) {
  if (typeof value === 'string') return redact(value);
  if (Array.isArray(value)) return value.map((v) => redactDeep(v, redact));
  if (value && typeof value === 'object') {
    const o = {};
    for (const [k, v] of Object.entries(value)) o[k] = redactDeep(v, redact);
    return o;
  }
  return value;
}

module.exports = { readEnvFile, secretValues, makeRedactor, redactDeep };
