import { defineConfig } from 'vite'

export default defineConfig({
    // base: './' allows the app to be deployed to any subdirectory
    // and still have assets load correctly.
    base: './',
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        // Generate sourcemaps for easier debugging in production
        sourcemap: false,
        // Minify output
        minify: 'esbuild',
    }
})
