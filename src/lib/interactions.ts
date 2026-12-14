export function initPreviewToggle(root: ParentNode = document): void {
  const container = root.querySelector('[data-analytics-preview]');
  if (!container) return;

  const buttons = Array.from(
    container.querySelectorAll<HTMLButtonElement>('[data-csat-mode]')
  );
  const legacySeries = container.querySelector<SVGElement>('[data-series="legacy"]');
  const caption = container.querySelector<HTMLElement>('[data-csat-caption]');

  const applyMode = (mode: 'official' | 'compare') => {
    for (const btn of buttons) {
      const isSelected = btn.dataset.csatMode === mode;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    }

    if (legacySeries) {
      legacySeries.setAttribute('data-highlighted', mode === 'compare' ? 'true' : 'false');
    }

    if (caption) {
      const nextText =
        mode === 'compare' ? caption.dataset.textCompare : caption.dataset.textOfficial;
      if (nextText) {
        caption.textContent = nextText;
      }
    }
  };

  for (const btn of buttons) {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.csatMode === 'compare' ? 'compare' : 'official';
      applyMode(mode);
    });
  }
}
