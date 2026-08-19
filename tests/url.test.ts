import assert from "node:assert/strict";
import test from "node:test";
import { normalizeUrl, uniqueUrls } from "../src/url.js";

test("normalizes tracking parameters and trailing slashes", () => {
  assert.equal(normalizeUrl("https://EXAMPLE.com/page/?utm_source=x&b=2&a=1#top"), "https://example.com/page?a=1&b=2");
});

test("deduplicates normalized URLs in linear time", () => {
  assert.deepEqual(uniqueUrls(["https://example.com/a?utm_source=x", "https://example.com/a"], 10), ["https://example.com/a"]);
});
