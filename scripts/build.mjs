import { build } from 'esbuild';
import { mkdir, copyFile, readFile, writeFile } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('node_modules/p5/lib/p5.min.js','dist/p5.min.js');
await build({ entryPoints: ['src/app.js'], outfile: 'dist/app.js', bundle: true, format: 'esm', target: ['es2022'], minify: true, legalComments: 'none' });
// Keep notices in a stable file: optional SDK package entry-point comments differ
// between npm's Windows and Linux installations, while executable output is equal.
const bundled=await readFile('dist/app.js','utf8');
await writeFile('dist/app.js','/*! Firebase SDK and dependencies: see licenses/firebase-bundle.txt */\n'+bundled);
await mkdir('dist/licenses',{recursive:true});
await copyFile('licenses/firebase-bundle.txt','dist/licenses/firebase-bundle.txt');
await copyFile('licenses/p5.txt','dist/licenses/p5.txt');
// GitHub Pages already serves main:/, so keep only generated runtime assets here.
await copyFile('dist/app.js','app.js');
await copyFile('dist/p5.min.js','p5.min.js');
