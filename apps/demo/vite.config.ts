import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Hybrid dev setup:
// - package.json declares `@me2em/chat-ui-kit-react: workspace:*` so pnpm links
//   the package and node_modules exists;
// - but Vite resolves the bare import to the UI-kit *source* (src/index.ts),
//   so editing a TSX/CSS in the UI-kit hot-reloads the demo in milliseconds
//   without rebuilding dist/. tsconfig.json `paths` mirrors this for tsc.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@me2em/chat-ui-kit-react': path.resolve(__dirname, '../../src/index.ts'),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5174,
  },
});
