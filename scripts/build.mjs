import { build } from 'esbuild';
import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('node_modules/p5/lib/p5.min.js','dist/p5.min.js');
await build({ entryPoints: ['src/app.js'], outfile: 'dist/app.js', bundle: true, format: 'esm', target: ['es2022'], minify: true, legalComments: 'inline' });
// GitHub Pages already serves main:/, so keep only generated runtime assets here.
await copyFile('dist/app.js','app.js');
await copyFile('dist/p5.min.js','p5.min.js');
