import fs from 'node:fs';
import path from 'node:path';
import licenseCheckerPkg from 'license-checker';

const licenseChecker = licenseCheckerPkg.default ?? licenseCheckerPkg;

const allowedLicenses = new Set([
  'MIT',
  'ISC',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'Apache-2.0',
]);

const artifactsDir = path.resolve(process.cwd(), 'artifacts');
const reportPath = path.join(artifactsDir, 'license-report.json');

function normalizeTokens(licenseText) {
  return licenseText
    .replace(/[()]/g, '')
    .split(/\s+(?:OR|AND|WITH)\s+|\s*\/\s*|\s*,\s*/i)
    .map((token) => token.trim())
    .filter(Boolean);
}

function isAllowedLicense(rawLicense) {
  if (!rawLicense) {
    return false;
  }

  const text = String(rawLicense).trim();
  if (!text || /UNKNOWN|UNLICENSED|UNLICENSED\*/i.test(text)) {
    return false;
  }
  if (/AGPL|GPL/i.test(text)) {
    return false;
  }

  if (allowedLicenses.has(text)) {
    return true;
  }

  const tokens = normalizeTokens(text);
  return tokens.length > 0 && tokens.every((token) => allowedLicenses.has(token));
}

function run() {
  licenseChecker.init(
    {
      start: process.cwd(),
      production: true,
      excludePrivatePackages: true,
      json: true,
    },
    (error, packages) => {
      if (error) {
        console.error('Failed to scan licenses:', error.message);
        process.exit(1);
      }

      if (!fs.existsSync(artifactsDir)) {
        fs.mkdirSync(artifactsDir, { recursive: true });
      }

      fs.writeFileSync(reportPath, JSON.stringify(packages, null, 2));

      const violations = Object.entries(packages).filter(([, metadata]) => {
        const license = metadata.licenses;
        return !isAllowedLicense(license);
      });

      if (violations.length > 0) {
        console.error('License policy violation detected.');
        for (const [pkg, metadata] of violations) {
          console.error(`- ${pkg}: ${metadata.licenses || 'UNKNOWN'}`);
        }
        console.error('Allowed licenses:', [...allowedLicenses].join(', '));
        process.exit(1);
      }

      console.log(`License policy check passed. Report written to ${reportPath}`);
    },
  );
}

run();
