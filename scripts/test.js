// Runs Vitest from the project's exact path on disk. On Windows a terminal may
// start in "d:\" instead of "D:\"; Vitest then loads itself twice and no test runs.
import { spawnSync } from 'node:child_process';
import { realpathSync } from 'node:fs';

const { status } = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', ...process.argv.slice(2)],
  { cwd: realpathSync.native('.'), stdio: 'inherit' },
);
process.exit(status ?? 1);
