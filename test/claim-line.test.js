import { test } from "node:test";
import assert from "node:assert/strict";
import { parseClaim } from "../src/claim-line.js";

test("empty description claims nothing", () => {
  assert.deepEqual(parseClaim(""), { closes: [], bounty: null });
});

test("reads several keywords, any case, in order", () => {
  assert.deepEqual(
    parseClaim("Closes #9\nfixes #11\nRESOLVES #13"),
    { closes: [9, 11, 13], bounty: null },
  );
});

test("removes duplicates", () => {
  assert.deepEqual(parseClaim("Closes #9, closes #9"), { closes: [9], bounty: null });
});

test("reads the first bounty line", () => {
  assert.deepEqual(
    parseClaim("Closes #11\nBounty: #60\nBounty: #61"),
    { closes: [11], bounty: 60 },
  );
});

test("ignores fenced code blocks", () => {
  const body = "Closes #9\n```\nCloses #99\nBounty: #99\n```\nBounty: #59";
  assert.deepEqual(parseClaim(body), { closes: [9], bounty: 59 });
});

test("description with no claim", () => {
  assert.deepEqual(parseClaim("just a refactor"), { closes: [], bounty: null });
});

test("non-string throws TypeError", () => {
  for (const body of [null, undefined, 42, {}]) {
    assert.throws(() => parseClaim(body), TypeError);
  }
});
