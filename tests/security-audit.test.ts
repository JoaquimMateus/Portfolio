import { describe, expect, it } from 'vitest';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN_PATTERNS: { label: string; regex: RegExp }[] = [
  { label: 'Internal IP 192.168.x.x', regex: /\b192\.168\.\d{1,3}\.\d{1,3}\b/ },
  { label: 'Corporate email @dataprev.gov.br', regex: /@dataprev\.gov\.br/i },
  { label: 'Internal VM hostname', regex: /VM\s*HCSO/i },
  { label: 'Default root password assignment', regex: /password['"]?\s*[:=]\s*['"]root['"]/i },
  { label: 'Personal phone number in source', regex: /98416[-\s]?6815/ },
  { label: 'AI assistant or Co-Authored-By marker', regex: /Co-Authored-By|Superpowers|Antigravity/i },
];

describe('Tracked source anti-leak security audit', () => {
  it('contains zero forbidden patterns across all git-tracked text files', () => {
    const tracked = execSync('git ls-files')
      .toString()
      .split('\n')
      .map((f) => f.trim())
      .filter(
        (f) =>
          f &&
          !f.endsWith('.pdf') &&
          f !== '.gitignore' &&
          f !== 'tests/repo-governance.test.ts' &&
          f !== 'tests/build-output.test.ts' &&
          f !== 'tests/security-audit.test.ts'
      );

    for (const relPath of tracked) {
      const fullPath = path.join(process.cwd(), relPath);
      if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) continue;
      const content = fs.readFileSync(fullPath, 'utf-8');
      for (const rule of FORBIDDEN_PATTERNS) {
        expect(content, `${rule.label} leaked in ${relPath}`).not.toMatch(rule.regex);
      }
    }
  });
});
