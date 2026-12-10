import { defineConfig } from 'vitest/config';

// El sitio se publica en https://andersonvj03.github.io/imc-web2026/
export default defineConfig({
  base: '/imc-web2026/',
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.test.ts'],
  },
});
