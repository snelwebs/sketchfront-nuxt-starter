#!/usr/bin/env node
/**
 * After `nuxt generate`: dist/ as a real folder. Nuxt writes the site to .output/public and makes dist a link to it
 * with an absolute path, which hosts that copy or check the folder (statichost.eu: "Directory `dist` does not exist")
 * do not follow. Hosts with a Nuxt preset of their own (Vercel, Netlify) write elsewhere; then there is nothing to do.
 */
import { cpSync, existsSync, lstatSync, rmSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(ROOT, 'dist');
const output = path.join(ROOT, '.output', 'public');

const isLink = (() => { try { return lstatSync(dist).isSymbolicLink(); } catch { return false; } })();
const built = (dir) => { try { return statSync(path.join(dir, 'index.html')).mtimeMs; } catch { return 0; } };
// The build just made .output/public (newer than dist/, which an earlier build copied); a preset that writes dist/
// itself leaves no newer .output/public, and dist/ stays.
if (existsSync(output) && (isLink || !existsSync(dist) || built(output) > built(dist))) {
  rmSync(dist, { recursive: true, force: true });
  cpSync(output, dist, { recursive: true });
  console.log('dist/ written (a copy of .output/public)');
}
