import { defineConfig } from 'vite';
import { resolve } from 'path';
import dts from 'vite-plugin-dts'; // Optional: For generating TypeScript definitions

export default defineConfig({
  plugins: [
    dts({ include: ['src'] }) // Generates your .d.ts files automatically
  ],
  build: {
    lib: {
      // Define the entry point and package formats
      entry: resolve(__dirname, 'src/index.ts'),
      name: 'odontogram-chart-react',
      fileName: (format) => `index.${format}.js`,
      formats: ['es', 'cjs'] // Outputs both ES Module and CommonJS formats
    },
    rollupOptions: {
      // Exclude peer dependencies you don't want bundled into your library
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM'
        }
      }
    }
  }
});
