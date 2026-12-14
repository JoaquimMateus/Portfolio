import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

describe('Repository governance and static assets', () => {
  const root = process.cwd();

  it('ignores local working docs and agent folders in git status', () => {
    const ignoredTargets = [
      '.agent',
      'docs/superpowers',
      'GUIA_GITHUB.md',
      'GUIA_SUPERPOWERS.md',
      'CONTRIBUICOES_ALUGAPP.md',
      'estudo_de_caso_painel_de_satisfa_o_e_governan_a_de_csat.md',
    ];
    for (const target of ignoredTargets) {
      const code = execSync(`git check-ignore "${target}"`).toString().trim();
      expect(code).toBe(target);
    }
  });

  it('locks git author identity and executable commit-msg hook', () => {
    expect(execSync('git config --local user.name').toString().trim()).toBe('joaquimmateus');
    expect(execSync('git config --local user.email').toString().trim()).toBe('mateusjoaquim10@gmail.com');
    const hookPath = path.join(root, '.git/hooks/commit-msg');
    expect(fs.existsSync(hookPath)).toBe(true);
    expect((fs.statSync(hookPath).mode & 0o111) !== 0).toBe(true);
  });

  it('ships a valid non-empty PDF curriculum file and bfcache-friendly vercel.json', () => {
    const pdfPath = path.join(root, 'public/cv/Mateus_Joaquim_Oliveira_Rocha_CV.pdf');
    expect(fs.existsSync(pdfPath)).toBe(true);
    const buf = fs.readFileSync(pdfPath);
    expect(buf.byteLength).toBeGreaterThan(50_000);
    expect(buf.subarray(0, 4).toString('ascii')).toBe('%PDF');

    const vercelCfg = fs.readFileSync(path.join(root, 'vercel.json'), 'utf-8');
    expect(vercelCfg).not.toContain('no-store');
  });
});
