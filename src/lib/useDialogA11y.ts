import { useEffect, useRef, type RefObject } from "react";
import { useLenis } from "lenis/react";

const FOCUSABLE =
  "a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex='-1'])";

export function useDialogA11y(
  isOpen: boolean,
  panelRef: RefObject<HTMLElement | null>,
  onClose: () => void
) {
  const lenis = useLenis();
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    lenis?.stop();

    const panel = panelRef.current;
    const focusFirst = () => {
      const items = panel
        ? Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE))
        : [];
      items.find((el) => el.tagName !== "IFRAME")?.focus();
    };
    focusFirst();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab" || !panel) return;

      const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || !panel.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      lenis?.start();
      previousFocus?.focus();
    };
  }, [isOpen, lenis, panelRef]);
}
