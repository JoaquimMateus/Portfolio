import type { CaseStudyProject } from '../data/portfolio';

export function hasScreenshots(project: Pick<CaseStudyProject, 'screenshots'>): boolean {
  return Array.isArray(project.screenshots) && project.screenshots.length > 0;
}

let supportsDisplayTransition: boolean | undefined;
function canTransitionDisplay(): boolean {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (typeof window === 'undefined' || !window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit(): boolean {
  return typeof window !== 'undefined' && Boolean(window.CSS?.supports?.('overlay', 'auto')) && canTransitionDisplay();
}

async function closeTopLayer(dialog: HTMLDialogElement): Promise<void> {
  if (!supportsTopLayerExit() && typeof dialog.getAnimations === 'function') {
    dialog.setAttribute('data-closing', '');
    const animations = dialog.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 300)),
      ]);
    }
    if (!dialog.hasAttribute('data-closing')) return;
    dialog.removeAttribute('data-closing');
  }
  dialog.close();
}

function setupTabs(dialog: HTMLDialogElement): void {
  const tabs = Array.from(dialog.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const panels = Array.from(dialog.querySelectorAll<HTMLElement>('[role="tabpanel"]'));
  if (tabs.length === 0) return;

  const activateTab = (nextTab: HTMLButtonElement, moveFocus = false) => {
    const targetId = nextTab.getAttribute('aria-controls');
    for (const tab of tabs) {
      const selected = tab === nextTab;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    }
    for (const panel of panels) {
      panel.hidden = panel.id !== targetId;
    }
    if (moveFocus) {
      nextTab.focus();
    }
  };

  for (let i = 0; i < tabs.length; i++) {
    const tab = tabs[i];
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex: number | null = null;
      if (event.key === 'ArrowRight') nextIndex = (i + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (i - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  }
}

export function initCaseStudyDrawers(root: Document = document): void {
  const dialogs = new Map<string, HTMLDialogElement>();
  for (const dialog of root.querySelectorAll<HTMLDialogElement>('[data-case-dialog]')) {
    const id = dialog.dataset.caseDialog;
    if (!id) continue;
    dialogs.set(id, dialog);
    setupTabs(dialog);

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) {
          void closeTopLayer(dialog);
        }
      });
    }

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      void closeTopLayer(dialog);
    });

    dialog.addEventListener('close', () => {
      if (window.location.hash === `#${id}`) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    });

    for (const closeBtn of dialog.querySelectorAll<HTMLButtonElement>('[data-close-case]')) {
      closeBtn.addEventListener('click', () => {
        void closeTopLayer(dialog);
      });
    }
  }

  const openDialogById = (id: string, updateHash: boolean) => {
    const target = dialogs.get(id);
    if (!target) return;
    for (const [otherId, otherDialog] of dialogs.entries()) {
      if (otherId !== id && otherDialog.hasAttribute('open')) {
        otherDialog.close();
      }
    }
    if (!target.hasAttribute('open')) {
      target.showModal();
    }
    if (updateHash && window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  for (const trigger of root.querySelectorAll<HTMLElement>('[data-open-case]')) {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.openCase;
      if (id) openDialogById(id, true);
    });
  }

  const syncFromHash = () => {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (rawHash && dialogs.has(rawHash)) {
      openDialogById(rawHash, false);
    }
  };

  syncFromHash();
  window.addEventListener('hashchange', syncFromHash);
}
