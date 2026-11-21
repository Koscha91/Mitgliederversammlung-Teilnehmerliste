import { defineConfig } from 'vite';

export default defineConfig({
  css: {
    preprocessorOptions: {
      scss: {
        // Bootstrap 5 nutzt noch ältere Sass-Syntax – Warnungen aus node_modules ausblenden
        quietDeps: true,
        silenceDeprecations: ['import'],
        // silenceDeprecations: ['import', 'color-functions', 'global-builtin', 'if-function'],
      },
    },
  },
});
