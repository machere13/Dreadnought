import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  resolve: {
    alias: [{ find: /^@dreadnought\/ui$/, replacement: fileURLToPath(new URL('./src/index.ts', import.meta.url)) }],
  },
  plugins: [
    {
      name: 'dreadnought-facade-styles',
      generateBundle(_options, bundle) {
        for (const entry of Object.values(bundle)) {
          if (entry.type === 'chunk' && entry.isEntry && ['react', 'vue'].includes(entry.name)) {
            entry.code = `import './style.css';\nimport '@dreadnought/themes/default.css';\n${entry.code}`;
          }
        }
      },
    },
  ],
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',
        react: 'src/adapters/react/index.ts',
        vue: 'src/adapters/vue/index.ts',
      },
      formats: ['es'],
      cssFileName: 'style',
    },
    rollupOptions: {
      external: [
        'vue',
        /^@dreadnought\/vue(\/|$)/,
        '@dreadnought/react/unstyled',
        '@dreadnought/react/logic',
        'react',
        'react/jsx-runtime',
      ],
    },
  },
});
