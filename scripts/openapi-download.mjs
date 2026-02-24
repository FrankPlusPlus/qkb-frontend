import fs from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const getArg = (name) => {
  const idx = args.indexOf(name);
  return idx >= 0 ? args[idx + 1] : undefined;
};

const url =
  getArg('--url') ||
  process.env.OPENAPI_URL ||
  process.env.VITE_OPENAPI_URL ||
  'http://localhost:8000/openapi.json';

const outPath = path.resolve(process.cwd(), 'openapi.json');

const res = await fetch(url);
if (!res.ok) {
  throw new Error(`Failed to download OpenAPI spec: ${res.status} ${res.statusText} (${url})`);
}

const text = await res.text();
await fs.writeFile(outPath, text, 'utf8');

console.log(`Saved OpenAPI spec to: ${outPath}`);
console.log(`Source: ${url}`);
