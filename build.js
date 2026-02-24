/**
 * Build script for Droona Website
 * Compiles SCSS to CSS and TypeScript to JS using Bun
 */

import { compile } from 'sass';
import { build } from 'esbuild';
import { watch } from 'fs';
import { mkdirSync, writeFileSync } from 'fs';

const args = process.argv;
const isWatch = args.includes('--watch');

console.log('🔨 Starting build...');

// Ensure dist directories exist
try {
  mkdirSync('app/dist/css', { recursive: true });
  mkdirSync('app/dist/js', { recursive: true });
  console.log('✅ Dist directories created successfully');
} catch (error) {
  console.error('❌ Failed to create dist directories:', error);
  process.exit(1);
}

// Build CSS from SCSS
async function buildCSS() {
  console.log('📦 Building CSS from SCSS...');
  
  try {
    const result = compile('app/src/scss/main.scss', {
      style: 'compressed',
      sourceMap: false,
    });
    
    writeFileSync('app/dist/css/main.min.css', result.css);
    console.log('✅ CSS built successfully');
  } catch (error) {
    console.error('❌ SCSS compilation error:', error);
    process.exit(1);
  }
}

// Build JS from TypeScript
async function buildJS() {
  console.log('📦 Building JS from TypeScript...');
  
  try {
    await build({
      entryPoints: ['app/src/ts/main.ts'],
      outfile: 'app/dist/js/main.min.js',
      minify: true,
      bundle: true,
      target: ['es2020'],
      format: 'iife',
      platform: 'browser',
      define: {
        'process.env.NODE_ENV': '"production"'
      }
    });
    console.log('✅ JS built successfully');
  } catch (error) {
    console.error('❌ TypeScript build error:', error);
    process.exit(1);
  }
}

// Run build
await buildCSS();
await buildJS();

console.log('🎉 Build completed!');

if (isWatch) {
  console.log('👀 Watching for changes...');
  
  // Watch SCSS files
  watch('app/src/scss', { recursive: true }, async (eventType, filename) => {
    if (filename && filename.endsWith('.scss')) {
      console.log(`📝 SCSS file changed: ${filename}`);
      await buildCSS();
    }
  });
  
  // Watch TS files
  watch('app/src/ts', { recursive: true }, async (eventType, filename) => {
    if (filename && filename.endsWith('.ts')) {
      console.log(`📝 TS file changed: ${filename}`);
      await buildJS();
    }
  });
}
