import { defineConfig } from "vitest/config";

// Standalone, so tests do not start the app's build plugins from vite.config.ts.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: { include: ["src/**/*.test.ts"] },
});
