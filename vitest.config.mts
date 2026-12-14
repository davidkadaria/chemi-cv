import path from 'node:path';
import { defineConfig } from 'vitest/config';

// The tests need no browser: `npm test` runs them.
export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  test: {
    include: ['tests/**/*.test.ts'],
    // Building a PDF takes a moment.
    testTimeout: 30000,
  },
});
