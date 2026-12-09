import { useEffect, type RefObject } from "react";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mantiene el foco del teclado dentro de un diálogo mientras está abierto y, al cerrarse,
 * lo devuelve al elemento que lo abrió.
 *
 * - `open`: el diálogo está abierto (para devolver el foco al cerrar).
 * - `trap`: además, Tab y Shift+Tab no salen del diálogo (solo en diálogos modales).
 */
export function useFocusTrap(ref: RefObject<HTMLElement | null>, open: boolean, trap = true) {
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!trap || e.key !== "Tab" || !ref.current) return;
      const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !ref.current.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !ref.current.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // Si el elemento que abrió el diálogo ya no existe (por ejemplo, un menú que se cerró),
      // el foco vuelve al control marcado con data-focus-return.
      const target =
        previouslyFocused && document.contains(previouslyFocused)
          ? previouslyFocused
          : document.querySelector<HTMLElement>("[data-focus-return]");
      target?.focus();
    };
  }, [ref, open, trap]);
}
