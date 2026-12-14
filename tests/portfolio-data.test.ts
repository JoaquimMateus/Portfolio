import { describe, expect, it } from 'vitest';
import {
  PROFILE,
  CSAT_SIMULATION,
  PROJECTS,
  SKILL_PILLARS,
  EXPERIENCES,
  EDUCATION_AND_CERTS,
} from '../src/data/portfolio';

describe('Portfolio structured content contract', () => {
  it('exposes full name Mateus Joaquim Oliveira Rocha and safe public contacts', () => {
    expect(PROFILE.fullName).toBe('Mateus Joaquim Oliveira Rocha');
    expect(PROFILE.brandName).toBe('MATEUS JOAQUIM OLIVEIRA ROCHA');
    expect(PROFILE.email).toBe('mateusjoaquim10@gmail.com');
    expect(PROFILE.linkedinUrl).toBe('https://www.linkedin.com/in/mateus-joaquim');
    expect(PROFILE.githubUrl).toBe('https://github.com/JoaquimMateus');
    expect(PROFILE.cvUrl).toBe('/cv/Mateus_Joaquim_Oliveira_Rocha_CV.pdf');
    expect(JSON.stringify(PROFILE)).not.toMatch(/98416|6815/);
  });

  it('centralizes illustrative synthetic CSAT series showing Top 2 Box rise vs legacy distortion', () => {
    expect(CSAT_SIMULATION.badge).toContain('Base Sintética');
    const first = CSAT_SIMULATION.points[0];
    const last = CSAT_SIMULATION.points[CSAT_SIMULATION.points.length - 1];
    expect(last.top2Box).toBeGreaterThan(first.top2Box);
    expect(last.legacyAvg20).toBeLessThan(first.legacyAvg20);
  });

  it('defines all 3 projects in data-analyst priority order with Data/SQL framing for AlugApp', () => {
    expect(PROJECTS.map((p) => p.id)).toEqual([
      'projeto-csat',
      'projeto-pfat',
      'projeto-alugapp',
    ]);
    const alugapp = PROJECTS[2];
    expect(alugapp.category).toContain('SQL');
    expect(alugapp.title).toMatch(/Modelagem|Dados|SQL/i);
    expect(alugapp.cardSummary.toLowerCase()).not.toMatch(/react|capacitor|android|websocket/);
  });

  it('includes Dataprev, MGI, CEUB and Azure DP-900 in trajectory', () => {
    const expOrgs = EXPERIENCES.map((e) => e.organization).join(' | ');
    expect(expOrgs).toContain('Dataprev');
    expect(expOrgs).toContain('Ministério da Gestão e Inovação em Serviços Públicos');
    expect(expOrgs).toContain('CEUB');
    expect(SKILL_PILLARS).toHaveLength(4);
    expect(JSON.stringify(EDUCATION_AND_CERTS)).toContain('DP-900');
  });
});
