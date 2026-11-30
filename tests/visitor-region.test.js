import { test } from "node:test";
import assert from "node:assert/strict";
import handler from "../api/visitor-region.js";

function request(method, country) {
  const res = {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
  handler({ method, headers: { "x-vercel-ip-country": country } }, res);
  return res;
}

test("selects India only for visitors in India", () => {
  assert.equal(request("GET", "IN").body.region, "india");
  assert.equal(request("GET", "IN").body.country, "IN");
  assert.equal(request("GET", "US").body.region, "us");
  assert.equal(request("GET", "US").body.country, "US");
  assert.equal(request("GET", undefined).body.region, "us");
  assert.equal(request("GET", undefined).body.country, null);
  assert.equal(request("GET", "IN").headers["Cache-Control"], "no-store");
});

test("rejects other methods", () => {
  const res = request("POST", "IN");
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "GET");
});
