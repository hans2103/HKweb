// scripts/update-releases.mjs
//
// Saves the releases of every open-source project in src/data/releases.json, the
// fallback for a build in which GitHub does not answer. Only the filtered notes are
// saved. Run it now and then, or after adding a project:
//
//   npm run releases
//
// Uses GITHUB_TOKEN when it is set.

import { readdir, readFile, writeFile } from 'node:fs/promises';

import { loadReleases } from '../src/lib/releases.ts';

const DIR = 'src/content/projecten';
const FILE = 'src/data/releases.json';

const repos = await Promise.all(
    (await readdir(DIR)).map(
        async (file) => (await readFile(`${DIR}/${file}`, 'utf8')).match(/^repo: (.+)$/m)[1]
    )
);
const saved = JSON.parse(await readFile(FILE, 'utf8').catch(() => '{}'));
const releases = await loadReleases(repos.sort(), saved, { token: process.env.GITHUB_TOKEN });

await writeFile(FILE, `${JSON.stringify(releases, null, 4)}\n`);
console.log(`${FILE}: ${repos.length} projects`);
