import { expect, test } from "vitest";

// Temporary: checks that a failing test blocks the PR merge.
test("fails on purpose", () => {
  expect(1).toBe(2);
});
