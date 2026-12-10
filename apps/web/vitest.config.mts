import { defineConfig } from 'vitest/config';

// Two kinds of tests:
// - convex: Convex functions, run with convex-test in the same kind of runtime Convex uses.
// - unit: plain logic in src/ (formatting, filters) that runs in Node.
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'convex',
          include: ['convex/**/*.test.ts'],
          environment: 'edge-runtime',
          server: { deps: { inline: ['convex-test'] } },
        },
      },
      {
        test: {
          name: 'unit',
          include: ['src/**/*.test.ts'],
          environment: 'node',
        },
      },
    ],
  },
});
