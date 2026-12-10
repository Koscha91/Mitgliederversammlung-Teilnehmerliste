import { defineConfig } from 'vite';
import checker from 'vite-plugin-checker';

export default defineConfig({
  // Pfad für GitHub Pages: https://koscha91.github.io/Mitgliederversammlung-Teilnehmerliste/
  base: '/Mitgliederversammlung-Teilnehmerliste/',
  //plugins: [checker({ typescript: true })],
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
