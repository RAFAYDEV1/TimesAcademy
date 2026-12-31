import { defineConfig } from "vitest/config";

// Separate from vite.config.ts on purpose: tests need no TanStack/Nitro plugins.
export default defineConfig({ test: { include: ["src/**/*.test.ts"], pool: "forks" } });
