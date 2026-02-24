import { spawn } from 'node:child_process';
import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const isWin = process.platform === 'win32';

const run = (cmd, cmdArgs) =>
  new Promise((resolve, reject) => {
    const child = spawn(cmd, cmdArgs, { stdio: 'inherit' });
    child.on('exit', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited with code ${code}`));
    });
  });

const runNpm = (npmArgs) => {
  if (!isWin) return run('npm', npmArgs);

  const comspec = process.env.ComSpec || 'cmd.exe';
  return run(comspec, ['/d', '/s', '/c', 'npm', ...npmArgs]);
};

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const openapiPath = path.join(repoRoot, 'openapi.json');

const hasOpenApiFile = async () => {
  try {
    await access(openapiPath);
    return true;
  } catch {
    return false;
  }
};

try {
  await runNpm(['run', 'api:download', '--', ...process.argv.slice(2)]);
} catch (err) {
  if (await hasOpenApiFile()) {
    console.warn('[api:update] OpenAPI download failed; using existing openapi.json.');
    console.warn(String(err?.message ?? err));
  } else {
    throw err;
  }
}

await runNpm(['run', 'api:generate']);
