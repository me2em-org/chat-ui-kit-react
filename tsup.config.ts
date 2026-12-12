import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    styles: 'src/styles/globals.css',
  },
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  treeshake: true,
  external: [
    'react',
    'react-dom',
    'react/jsx-runtime',
    '@radix-ui/react-dialog',
    '@radix-ui/react-dropdown-menu',
    '@radix-ui/react-select',
    '@radix-ui/react-switch',
    '@radix-ui/react-tooltip',
    'lucide-react',
    'mermaid',
    'react-markdown',
    'rehype-highlight',
    'remark-breaks',
    'remark-gfm',
  ],
});