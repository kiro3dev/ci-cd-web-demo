import test from "node:test";
import assert from "node:assert/strict";
import { add, getMessage } from "../src/app.js";

test("اختبار الجمع", () => {
  assert.equal(add(2, 3), 5);
});

test("اختبار الرسالة", () => {
  assert.ok(getMessage().length > 0);
});
