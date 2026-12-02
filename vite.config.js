import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('katex')) return 'vendor-katex';
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('/src/data/')) {
            if (/physicsNotes|physicsVol|physicsSectionEnrichments|physicsDerivationsReference|physicsSamplePaper/.test(id)) {
              return 'data-physics-core';
            }
            if (/chemistry|reactionDiagramsData/.test(id)) {
              return 'data-chemistry-core';
            }
            if (/biologyNotes|biologyVol2|biologyImportantQuestionsData|biologyStructured/.test(id)) {
              return 'data-biology-core';
            }
            if (/psychologyNotes|psychologyImportant|psychologyStructured|englishNotes|englishImportant|englishStructured|mathsNotes|appliedMathsNotes/.test(id)) {
              return 'data-other-subjects-core';
            }
            return 'data-syllabus-and-banks';
          }
        }
      }
    }
  }
})
