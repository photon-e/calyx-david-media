import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    sourcemap: false,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: /node_modules[\\/]react(?:-dom)?[\\/]/,
            },
            {
              name: 'motion',
              test: /node_modules[\\/]framer-motion[\\/]/,
            },
          ],
        },
      },
    },
  },
});
