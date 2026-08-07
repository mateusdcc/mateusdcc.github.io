import { execFileSync } from 'node:child_process';
import { cp, mkdir, rm } from 'node:fs/promises';

const output = 'dist';

async function resetOutput() {
  await rm(output, { force: true, recursive: true });
  await mkdir(`${output}/assets/styles`, { recursive: true });
}

function compileTypeScript() {
  execFileSync('tsc', ['--outDir', `${output}/assets/js`], {
    stdio: 'inherit',
  });
}

async function copyStaticFiles() {
  await cp('index.html', `${output}/index.html`);
  await cp('src/styles', `${output}/assets/styles`, { recursive: true });
  await cp('content', `${output}/content`, { recursive: true });
}

async function build() {
  await resetOutput();
  compileTypeScript();
  await copyStaticFiles();
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
