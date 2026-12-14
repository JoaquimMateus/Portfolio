import { beforeAll, describe, expect, it } from 'vitest';
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

describe('Production static build verification (dist/)', () => {
  const distDir = path.join(process.cwd(), 'dist');
  let html = '';

  beforeAll(() => {
    execSync('npm run build', {
      stdio: 'pipe',
      env: {
        ...process.env,
        XDG_CONFIG_HOME: '/tmp',
        ASTRO_TELEMETRY_DISABLED: '1',
      },
    });
    html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  }, 30_000);

  it('produces pt-BR document with single h1, skip-link target, full name and Person JSON-LD', () => {
    expect(html).toMatch(/<html[^>]*lang="pt-BR"/);
    const h1Matches = html.match(/<h1\b/gi) ?? [];
    expect(h1Matches).toHaveLength(1);
    expect(html).toContain('id="conteudo-principal"');
    expect(html).toContain('MATEUS JOAQUIM OLIVEIRA ROCHA');
    expect(html).toContain('Mateus Joaquim Oliveira Rocha');
    expect(html).toContain('"@type":"Person"');
  });

  it('renders all 3 native modal dialogs with closedby="any" and zero "em breve" placeholders', () => {
    expect(html).toContain('id="dialog-projeto-csat"');
    expect(html).toContain('id="dialog-projeto-pfat"');
    expect(html).toContain('id="dialog-projeto-alugapp"');
    expect(html).toContain('closedby="any"');
    expect(html.toLowerCase()).not.toContain('em breve');
    expect(html).not.toContain('Painéis (Power BI)');
  });

  it('copies the CV PDF into dist/cv/ and leaks zero forbidden strings in compiled HTML', () => {
    const builtPdf = path.join(distDir, 'cv/Mateus_Joaquim_Oliveira_Rocha_CV.pdf');
    expect(fs.existsSync(builtPdf)).toBe(true);
    expect(fs.statSync(builtPdf).size).toBeGreaterThan(50_000);

    expect(html).not.toMatch(/\b192\.168\.\d{1,3}\.\d{1,3}\b/);
    expect(html).not.toMatch(/@dataprev\.gov\.br/i);
    expect(html).not.toMatch(/98416[-\s]?6815/);
    expect(html).not.toMatch(/Co-Authored-By/i);
  });
});
