import { test } from "node:test";
import assert from "node:assert/strict";
import { deadlineFrom } from "../src/deadline.js";

test("adds days in seconds", () => {
  assert.equal(deadlineFrom(14, 1700000000), 1701209600n);
});

test("accepts both limits", () => {
  assert.equal(deadlineFrom(1, 0), 86400n);
  assert.equal(deadlineFrom(365, 0), 31536000n);
});

test("rejects out-of-range days", () => {
  for (const days of [0, 366, 1.5, -1, "14", NaN]) {
    assert.throws(() => deadlineFrom(days, 0), RangeError);
  }
});

test("rejects bad nowSeconds", () => {
  for (const now of [-1, 1.5, "0", NaN]) {
    assert.throws(() => deadlineFrom(14, now), RangeError);
  }
});
