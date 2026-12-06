import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  server: { host: '127.0.0.1', fs: { deny: ['.env', '.env.*', '**/.git/**', '**/private/**'] } },
  build: { sourcemap: false, target: 'es2022' },
});
