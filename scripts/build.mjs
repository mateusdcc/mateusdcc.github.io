import { execFileSync } from 'node:child_process';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';

const whoIsMeEndpoint = 'https://mateusdcc.vercel.app/who-is-me';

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

async function copyWhoIsMeProfile() {
  try {
    const response = await fetch(whoIsMeEndpoint);
    if (!response.ok) return;
    const body = await response.text();
    JSON.parse(body);
    await mkdir(`${output}/assets/data`, { recursive: true });
    await writeFile(`${output}/assets/data/who-is-me.json`, body);
  } catch {
    console.warn('who-is-me endpoint unavailable; using the markdown fallback');
  }
}

async function build() {
  await resetOutput();
  compileTypeScript();
  await copyStaticFiles();
  await copyWhoIsMeProfile();
}

build().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
