import { execSync } from 'node:child_process';

const [, , baseArg, headArg] = process.argv;
const base = baseArg || process.env.BASE_SHA;
const head = headArg || process.env.HEAD_SHA || 'HEAD';

if (!base) {
  console.error('Missing base commit sha. Pass BASE_SHA/HEAD_SHA or CLI args.');
  process.exit(1);
}

const changedRaw = execSync(`git diff --name-only ${base}...${head}`, {
  encoding: 'utf8',
});
const changedFiles = changedRaw
  .split('\n')
  .map((line) => line.trim())
  .filter(Boolean);

const publishablePrefixes = [
  'packages/ui/',
  'packages/utils/',
  'packages/types/',
];

const touchesPublishablePackage = changedFiles.some((file) =>
  publishablePrefixes.some((prefix) => file.startsWith(prefix)),
);

if (!touchesPublishablePackage) {
  console.log('No publishable package changes detected. Changeset check skipped.');
  process.exit(0);
}

const hasChangeset = changedFiles.some(
  (file) => file.startsWith('.changeset/') && file.endsWith('.md') && file !== '.changeset/README.md',
);

if (!hasChangeset) {
  console.error('Detected changes in publishable packages without a .changeset/*.md file.');
  console.error('Please run `pnpm changeset` and commit the generated markdown file.');
  process.exit(1);
}

console.log('Changeset requirement satisfied.');
