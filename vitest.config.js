import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/**/*.test.js'],
    setupFiles: ['tests/setup.js'],
    // npm run coverage で計測する (ライブラリのコードだけが対象。デモページ用のスクリプトは除く)
    coverage: {
      provider: 'v8',
      include: ['src/scripts/**'],
      exclude: ['src/scripts/{main,control,toggle}.js'],
      reporter: ['text', 'html'],
    },
  },
});
