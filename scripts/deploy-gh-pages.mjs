import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const tmpDir = path.join(rootDir, '.gh-pages-tmp');

function run(cmd, args, cwd = rootDir) {
  const res = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: false });
  if (res.status !== 0) {
    throw new Error(`Command failed: ${cmd} ${args.join(' ')}`);
  }
}

function getOriginUrl() {
  const res = spawnSync('git', ['remote', 'get-url', 'origin'], {
    cwd: rootDir,
    encoding: 'utf8',
  });
  if (res.status !== 0 || !res.stdout.trim()) {
    throw new Error(
      'Git remote "origin" is not configured yet. Add origin first before deploying.'
    );
  }
  return res.stdout.trim();
}

function main() {
  if (!fs.existsSync(distDir)) {
    throw new Error('dist/ not found. Run "npm run build" first.');
  }

  const originUrl = getOriginUrl();
  fs.rmSync(tmpDir, { recursive: true, force: true });
  fs.cpSync(distDir, tmpDir, { recursive: true });

  try {
    run('git', ['init'], tmpDir);
    run('git', ['checkout', '-b', 'gh-pages'], tmpDir);
    run('git', ['add', '-A'], tmpDir);
    run('git', ['commit', '-m', 'Deploy FontCraft Studio to GitHub Pages'], tmpDir);
    run('git', ['remote', 'add', 'origin', originUrl], tmpDir);
    run('git', ['push', '--force', 'origin', 'gh-pages'], tmpDir);
    console.log('Successfully pushed dist/ to origin/gh-pages.');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
