import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { build } from 'vite';

const rootDir = process.cwd();
const testTmpDir = path.join(rootDir, '.test-tmp');

async function main() {
  try {
    await build({
      configFile: false,
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: 'tests/fontEngine.test.ts',
        outDir: '.test-tmp',
        emptyOutDir: true,
        minify: false,
      },
    });

    const compiledTest = path.join(testTmpDir, 'fontEngine.test.js');
    const result = spawnSync(process.execPath, ['--test', compiledTest], {
      stdio: 'inherit',
    });

    if (result.status !== 0) {
      process.exit(result.status ?? 1);
    }
  } finally {
    fs.rmSync(testTmpDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
