import assert from "node:assert/strict";
import { test } from "node:test";
import { appVersion } from "./app";

test("appVersion meldt de release, kort een commit in en valt terug op package.json", () => {
  assert.equal(appVersion("1.2.0", "0.1.0"), "1.2.0");
  assert.equal(appVersion("1.1.0+abc1234", "0.1.0"), "1.1.0+abc1234");
  assert.equal(appVersion("f1c5b4e0123456789abcdef0123456789abcdef0", "0.1.0"), "f1c5b4e");
  assert.equal(appVersion(undefined, "0.1.0"), "0.1.0");
  assert.equal(appVersion("  ", "0.1.0"), "0.1.0");
});
