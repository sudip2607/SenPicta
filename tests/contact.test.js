import { test } from "node:test";
import assert from "node:assert/strict";
import process from "node:process";
import handler from "../api/contact.js";

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

function configure(t, values) {
  for (const [key, value] of Object.entries(values)) {
    const previous = process.env[key];
    t.after(() => {
      if (previous === undefined) delete process.env[key];
      else process.env[key] = previous;
    });
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

const request = {
  method: "POST",
  body: { name: "Test", email: "test@example.com", message: "Hello", captchaToken: "test-token" }
};

test("Formspree mode forwards the unspent captcha token for verification", async (t) => {
  configure(t, { CAPTCHA_VERIFIER: "formspree", FORMSPREE_FORM_ID: "test-form", HCAPTCHA_SECRET: undefined });
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, options });
    return { ok: true, status: 200 };
  });
  const res = response();
  await handler(request, res);
  assert.equal(res.statusCode, 200);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, "https://formspree.io/f/test-form");
  assert.equal(JSON.parse(calls[0].options.body)["h-captcha-response"], "test-token");
});

test("Formspree mode rejects missing tokens and upstream failures", async (t) => {
  configure(t, { CAPTCHA_VERIFIER: "formspree", FORMSPREE_FORM_ID: "test-form" });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => ({
    ok: false, status: 403, json: async () => ({ error: "hCaptcha failed. error_codes=[invalid-input-response]" })
  }));
  const log = t.mock.method(console, "error", () => {});
  const missing = response();
  await handler({ ...request, body: { ...request.body, captchaToken: "" } }, missing);
  assert.equal(missing.statusCode, 400);
  assert.equal(fetchMock.mock.callCount(), 0);
  const rejected = response();
  await handler(request, rejected);
  assert.equal(rejected.statusCode, 502);
  assert.ok(log.mock.calls.some((call) =>
    call.arguments[0] === "Formspree CAPTCHA error codes:" &&
    call.arguments[1] === "invalid-input-response"
  ));
});

test("server mode verifies first and does not forward a spent token", async (t) => {
  configure(t, { CAPTCHA_VERIFIER: undefined, FORMSPREE_FORM_ID: "test-form", HCAPTCHA_SECRET: "test-secret" });
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, options });
    return url.includes("hcaptcha.com") ? { json: async () => ({ success: true }) } : { ok: true, status: 200 };
  });
  const res = response();
  await handler(request, res);
  assert.equal(res.statusCode, 200);
  assert.equal(calls.length, 2);
  assert.equal(JSON.parse(calls[1].options.body)["h-captcha-response"], undefined);
});

test("server mode never forwards a failed captcha", async (t) => {
  configure(t, { CAPTCHA_VERIFIER: "server", FORMSPREE_FORM_ID: "test-form", HCAPTCHA_SECRET: "test-secret" });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => ({ json: async () => ({ success: false }) }));
  const res = response();
  await handler(request, res);
  assert.equal(res.statusCode, 400);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test("invalid verification configuration fails closed", async (t) => {
  configure(t, { CAPTCHA_VERIFIER: "invalid" });
  const fetchMock = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  const res = response();
  await handler(request, res);
  assert.equal(res.statusCode, 500);
  assert.equal(fetchMock.mock.callCount(), 0);
});
