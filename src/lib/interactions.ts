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

export async function copyEmailWithFallback(
  button: HTMLButtonElement,
  root: ParentNode = document
): Promise<boolean> {
  const email = button.dataset.copyEmail ?? '';
  if (!email) return false;

  const labelEl = button.querySelector<HTMLElement>('[data-copy-label]');
  const statusEl = root.querySelector<HTMLElement>('[data-copy-status]');

  let copied = false;
  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied && typeof document !== 'undefined') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand?.('copy') ?? false;
      textarea.remove();
    } catch {
      copied = false;
    }
  }

  if (labelEl) {
    labelEl.textContent = copied ? 'E-mail copiado!' : email;
  }
  if (statusEl) {
    statusEl.textContent = copied
      ? `E-mail ${email} copiado para a área de transferência.`
      : `Copie o e-mail manualmente: ${email}`;
  }

  return copied;
}

export function initCopyEmail(root: ParentNode = document): void {
  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-copy-email]');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      void copyEmailWithFallback(button, root);
    });
  }
}
