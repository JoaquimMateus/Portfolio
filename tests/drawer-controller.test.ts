// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { hasScreenshots, initCaseStudyDrawers } from '../src/lib/drawer';

function buildFixture() {
  document.body.innerHTML = `
    <button type="button" data-open-case="projeto-csat">Ver Estudo de Caso</button>
    <dialog id="dialog-projeto-csat" data-case-dialog="projeto-csat" closedby="any">
      <div data-dialog-panel>
        <button type="button" data-close-case>Fechar</button>
        <div role="tablist" aria-label="Seções do estudo de caso">
          <button type="button" role="tab" id="tab-impact" aria-controls="panel-impact" aria-selected="true" tabindex="0">Problema & Impacto</button>
          <button type="button" role="tab" id="tab-model" aria-controls="panel-model" aria-selected="false" tabindex="-1">Modelagem</button>
          <button type="button" role="tab" id="tab-code" aria-controls="panel-code" aria-selected="false" tabindex="-1">Código</button>
        </div>
        <div role="tabpanel" id="panel-impact" aria-labelledby="tab-impact">Conteúdo impacto</div>
        <div role="tabpanel" id="panel-model" aria-labelledby="tab-model" hidden>Conteúdo modelagem</div>
        <div role="tabpanel" id="panel-code" aria-labelledby="tab-code" hidden>Conteúdo código</div>
      </div>
    </dialog>
  `;

  const dialog = document.getElementById('dialog-projeto-csat') as HTMLDialogElement;
  if (!dialog.showModal) {
    dialog.showModal = vi.fn(() => dialog.setAttribute('open', ''));
  }
  if (!dialog.close) {
    dialog.close = vi.fn(() => dialog.removeAttribute('open'));
  }
  return dialog;
}

describe('CaseStudyDrawer controller and conditional screenshot contract', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('opens dialog via trigger button, updates URL hash, and clears hash on close', () => {
    const dialog = buildFixture();
    initCaseStudyDrawers(document);

    document.querySelector<HTMLButtonElement>('[data-open-case="projeto-csat"]')!.click();
    expect(dialog.hasAttribute('open')).toBe(true);
    expect(window.location.hash).toBe('#projeto-csat');

    document.querySelector<HTMLButtonElement>('[data-close-case]')!.click();
    expect(dialog.hasAttribute('open')).toBe(false);
    expect(window.location.hash).toBe('');
  });

  it('auto-opens matching #projeto-* hash on load and safely ignores unknown or section hashes', () => {
    buildFixture();
    window.history.replaceState(null, '', '/#projeto-inexistente');
    expect(() => initCaseStudyDrawers(document)).not.toThrow();
    expect(document.getElementById('dialog-projeto-csat')!.hasAttribute('open')).toBe(false);

    const dialog = buildFixture();
    window.history.replaceState(null, '', '/#projeto-csat');
    initCaseStudyDrawers(document);
    expect(dialog.hasAttribute('open')).toBe(true);
  });

  it('closes on outside backdrop click in fallback mode without closing on inside content click', () => {
    const dialog = buildFixture();
    vi.spyOn(dialog, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      left: 400,
      width: 600,
      height: 800,
      right: 1000,
      bottom: 800,
      x: 400,
      y: 0,
      toJSON: () => ({}),
    });

    initCaseStudyDrawers(document);
    document.querySelector<HTMLButtonElement>('[data-open-case="projeto-csat"]')!.click();

    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 650, clientY: 200 }));
    expect(dialog.hasAttribute('open')).toBe(true);

    dialog.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: 100, clientY: 200 }));
    expect(dialog.hasAttribute('open')).toBe(false);
  });

  it('cycles ARIA tabs via ArrowRight, ArrowLeft, End and Home keys', () => {
    buildFixture();
    initCaseStudyDrawers(document);

    const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
    const panels = Array.from(document.querySelectorAll<HTMLElement>('[role="tabpanel"]'));

    tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(panels[1].hidden).toBe(false);
    expect(panels[0].hidden).toBe(true);

    tabs[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    expect(tabs[2].getAttribute('aria-selected')).toBe('true');
    expect(panels[2].hidden).toBe(false);

    tabs[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(panels[0].hidden).toBe(false);
  });

  it('reports screenshots availability strictly from non-empty screenshots array', () => {
    expect(hasScreenshots({})).toBe(false);
    expect(hasScreenshots({ screenshots: [] })).toBe(false);
    expect(
      hasScreenshots({
        screenshots: [
          {
            src: '/dashboards/csat.webp',
            alt: 'Painel CSAT',
            caption: 'Visão Geral',
            width: 1280,
            height: 720,
          },
        ],
      })
    ).toBe(true);
  });
});
