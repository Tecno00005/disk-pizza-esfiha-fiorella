import { useSyncExternalStore } from 'react';

/**
 * Estado compartilhado do cabeçalho: esconde ao rolar para baixo (após 640px) e reaparece ao subir.
 * Uma única fonte de verdade para o cabeçalho e para a barra de categorias.
 */
let hidden = false;
let scrolled = false;
let last = 0;
let snapshot = { hidden, scrolled };
const listeners = new Set<() => void>();
let attached = false;

function onScroll() {
  const y = window.scrollY;
  let nextHidden = hidden;
  if (y > 640 && y > last + 6) nextHidden = true;
  else if (y < last - 6 || y < 640) nextHidden = false;
  last = y;
  const nextScrolled = y > 24;
  if (nextHidden !== hidden || nextScrolled !== scrolled) {
    hidden = nextHidden;
    scrolled = nextScrolled;
    snapshot = { hidden, scrolled };
    listeners.forEach((l) => l());
  }
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!attached) {
    attached = true;
    last = window.scrollY;
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  return () => {
    listeners.delete(cb);
  };
}

export function useScrollState() {
  return useSyncExternalStore(subscribe, () => snapshot, () => snapshot);
}

export function useHeaderHidden(): boolean {
  return useScrollState().hidden;
}
