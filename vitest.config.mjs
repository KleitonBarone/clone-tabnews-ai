import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.mjs"],
    globalSetup: ["tests/global-setup.mjs"],
    // Fails tests that never call expect(), alongside ESLint's vitest/expect-expect.
    expect: { requireAssertions: true },
  },
});
