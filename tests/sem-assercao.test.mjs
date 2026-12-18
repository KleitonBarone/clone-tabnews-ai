import { test } from "vitest";

// Temporary: checks that a test with no assertions blocks the PR merge.
test("has no assertions", async () => {
  await fetch("http://localhost:8001");
});
