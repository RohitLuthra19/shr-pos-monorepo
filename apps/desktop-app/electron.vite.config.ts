import { defineConfig } from "electron-vite";
import { resolve } from "path";

export default defineConfig({
  main: {
    build: {
      rollupOptions: {
        input: resolve(__dirname, "src/main.ts"),
      },
    },
  },
  preload: {
    build: {
      rollupOptions: {
        input: resolve(__dirname, "src/preload.ts"),
      },
    },
  },
  renderer: {
    build: {
      rollupOptions: {
        input: resolve(__dirname, "src/renderer/index.html"),
      },
    },
    define: {
      global: 'globalThis',
    },
    resolve: {
      alias: {
        'ui-components': resolve(__dirname, '../../packages/ui-components/dist/index.js'),
        'core-lib': resolve(__dirname, '../../packages/core-lib/dist/index.js')
      }
    }
  },
});
