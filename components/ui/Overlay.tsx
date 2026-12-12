"use client";

import { useEffect, useRef } from "react";

/**
 * Barrierefreies Vollbild-Overlay auf Basis von <dialog>:
 * Fokus bleibt im Overlay, Esc und Klick daneben schließen, der Fokus kehrt
 * zum Auslöser zurück. Optional mit Anker (#…), damit das Overlay teilbar ist.
 */
export default function Overlay({
  open,
  onClose,
  label,
  hash,
  children,
  size = "full",
}: {
  open: boolean;
  onClose: () => void;
  /** Zugänglicher Name des Overlays */
  label: string;
  /** Anker ohne #, z. B. "projekt-1" */
  hash?: string;
  children: React.ReactNode;
  size?: "full" | "panel";
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      opener.current = document.activeElement;
      d.showModal();
      document.documentElement.classList.add("overlay-open");
      if (hash && location.hash !== `#${hash}`) history.replaceState(null, "", `#${hash}`);
    } else if (!open && d.open) {
      d.close();
    }
  }, [open, hash]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handleClose = () => {
      document.documentElement.classList.remove("overlay-open");
      if (hash && location.hash === `#${hash}`) history.replaceState(null, "", location.pathname + location.search);
      (opener.current as HTMLElement | null)?.focus?.({ preventScroll: true });
      onClose();
    };
    d.addEventListener("close", handleClose);
    return () => d.removeEventListener("close", handleClose);
  }, [hash, onClose]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClick={(e) => {
        // Klick auf den Hintergrund (außerhalb des Inhalts) schließt
        if (e.target === ref.current) ref.current?.close();
      }}
      className={`overlay m-0 max-h-none max-w-none bg-transparent p-0 text-fg backdrop:bg-ink-950/80 ${
        size === "full" ? "h-[100dvh] w-screen sm:p-3 lg:p-6" : "ml-auto h-[100dvh] w-full sm:w-[min(36rem,100vw)]"
      }`}
    >
      <div
        className={`overlay-panel relative h-full overflow-y-auto overscroll-contain bg-ink-900 ${
          size === "full" ? "sm:rounded-md sm:border sm:border-line" : "border-l border-line"
        }`}
      >
        <form method="dialog" className="sticky top-0 z-10 flex justify-end p-3 sm:p-5">
          <button
            type="submit"
            className="flex h-11 min-w-11 items-center justify-center gap-2 rounded-sm border border-line-strong bg-ink-900 px-3 text-[0.9375rem] text-fg transition-colors hover:border-fg"
          >
            Schließen
            <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </form>
        {open && children}
      </div>
    </dialog>
  );
}
