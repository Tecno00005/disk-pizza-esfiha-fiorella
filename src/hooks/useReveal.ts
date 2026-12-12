import { useCallback } from 'react';

/**
 * Animação de entrada leve (opacity + transform em CSS), com um único IntersectionObserver compartilhado.
 * - Elementos que já estão visíveis ao montar NÃO são animados.
 * - Sem JS, sem IntersectionObserver ou com prefers-reduced-motion, o conteúdo aparece normalmente.
 * - Cada elemento é observado uma única vez e liberado logo após entrar na tela.
 */
let observer: IntersectionObserver | null = null;

function getObserver() {
  if (observer || typeof window === 'undefined' || !('IntersectionObserver' in window)) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        observer?.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );
  return observer;
}

const reducedMotion = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function useReveal<T extends HTMLElement>() {
  return useCallback((el: T | null) => {
    if (!el || reducedMotion()) return;
    const io = getObserver();
    if (!io) return;
    // Já está na tela (ou acima dela): mostra sem animar.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('reveal');
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
}
