// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { copyEmailWithFallback, initCopyEmail } from '../src/lib/interactions';

describe('Contact copy-email resilience', () => {
  it('copies email via navigator.clipboard when available and announces polite confirmation', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    document.body.innerHTML = `
      <button type="button" data-copy-email="mateusjoaquim10@gmail.com">
        <span data-copy-label>Copiar e-mail</span>
      </button>
      <span data-copy-status aria-live="polite"></span>
    `;

    initCopyEmail(document);
    await copyEmailWithFallback(
      document.querySelector<HTMLButtonElement>('[data-copy-email]')!,
      document
    );

    expect(writeText).toHaveBeenCalledWith('mateusjoaquim10@gmail.com');
    expect(document.querySelector('[data-copy-label]')!.textContent).toBe('E-mail copiado!');
    expect(document.querySelector('[data-copy-status]')!.textContent).toContain('mateusjoaquim10@gmail.com');
  });

  it('never throws when Clipboard API rejects or is unavailable, providing graceful fallback message', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('Permission denied')) },
      configurable: true,
    });

    document.body.innerHTML = `
      <button type="button" data-copy-email="mateusjoaquim10@gmail.com">
        <span data-copy-label>Copiar e-mail</span>
      </button>
      <span data-copy-status aria-live="polite"></span>
    `;

    await expect(
      copyEmailWithFallback(
        document.querySelector<HTMLButtonElement>('[data-copy-email]')!,
        document
      )
    ).resolves.not.toThrow();

    expect(document.querySelector('[data-copy-status]')!.textContent).toContain('mateusjoaquim10@gmail.com');
  });
});
