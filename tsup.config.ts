import { defineConfig } from 'tsup';
import { copyFileSync, mkdirSync } from 'fs';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    tokens: 'src/tokens.ts',
    types: 'src/types.ts',
    supabase: 'src/supabase.ts',
  },
  format: ['esm'],
  dts: true,
  clean: true,
  onSuccess: async () => {
    // Copy tokens.css to dist
    mkdirSync('dist', { recursive: true });
    copyFileSync('src/tokens.css', 'dist/tokens.css');
  },
});
