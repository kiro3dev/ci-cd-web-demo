import test from "node:test";
import assert from "node:assert/strict";
import { add, getStatusMessage } from "../src/app.js";

test("adds two numbers", () => {
  assert.equal(add(2, 3), 5);
  assert.equal(add(10, 15), 25);
});

test("returns status message", () => {
  const message = getStatusMessage();
  assert.ok(message.length > 0);
});
