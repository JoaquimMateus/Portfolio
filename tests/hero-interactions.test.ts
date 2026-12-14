// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { initPreviewToggle } from '../src/lib/interactions';

describe('Hero LiveAnalyticsPreview toggle interaction', () => {
  it('toggles legacy Média x 20 comparison overlay and updates aria-pressed + caption', () => {
    document.body.innerHTML = `
      <div data-analytics-preview>
        <button type="button" data-csat-mode="official" aria-pressed="true">Top 2 Box</button>
        <button type="button" data-csat-mode="compare" aria-pressed="false">Comparar Média × 20</button>
        <g data-series="legacy" class="opacity-30" data-highlighted="false"></g>
        <p data-csat-caption data-text-official="Evolução oficial Top 2 Box" data-text-compare="Comparativo revelando inflação por neutros">Evolução oficial Top 2 Box</p>
      </div>
    `;

    initPreviewToggle(document);

    const btnOfficial = document.querySelector<HTMLButtonElement>('[data-csat-mode="official"]')!;
    const btnCompare = document.querySelector<HTMLButtonElement>('[data-csat-mode="compare"]')!;
    const legacySeries = document.querySelector<SVGGElement>('[data-series="legacy"]')!;
    const caption = document.querySelector<HTMLElement>('[data-csat-caption]')!;

    btnCompare.click();
    expect(btnCompare.getAttribute('aria-pressed')).toBe('true');
    expect(btnOfficial.getAttribute('aria-pressed')).toBe('false');
    expect(legacySeries.getAttribute('data-highlighted')).toBe('true');
    expect(caption.textContent).toBe('Comparativo revelando inflação por neutros');

    btnOfficial.click();
    expect(btnOfficial.getAttribute('aria-pressed')).toBe('true');
    expect(btnCompare.getAttribute('aria-pressed')).toBe('false');
    expect(legacySeries.getAttribute('data-highlighted')).toBe('false');
    expect(caption.textContent).toBe('Evolução oficial Top 2 Box');
  });
});
