/** Wiederkehrende Klassen für Buttons und Felder – siehe DESIGN.md, Abschnitt 6 */
export const btnPrimary =
  "btn-p inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-signal px-6 py-3 text-[1rem] font-semibold text-on-signal transition-colors hover:bg-signal-strong disabled:cursor-not-allowed disabled:opacity-40";

export const btnSecondary =
  "btn-s inline-flex min-h-12 items-center justify-center gap-2 rounded-sm border border-line-strong px-6 py-3 text-[1rem] font-medium text-fg transition-colors hover:border-fg disabled:cursor-not-allowed disabled:opacity-40";

export const btnDarkOnLight =
  "btn-d inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-ink-950 px-6 py-3 text-[1rem] font-semibold text-fg transition-colors hover:bg-ink-700 disabled:cursor-not-allowed disabled:opacity-40";

export const quietLink =
  "underline decoration-1 underline-offset-4 transition-colors hover:text-signal";

export const inputDark =
  "in-c block min-h-12 w-full rounded-sm border border-line-strong bg-ink-800 px-4 py-3 text-[1rem] text-fg placeholder:text-fg-subtle outline-none transition-colors focus:border-signal focus-visible:outline-none";

export const inputLight =
  "in-c block min-h-12 w-full rounded-sm border border-paper-line bg-paper-card px-4 py-3 text-[1rem] text-paper-fg placeholder:text-[#6b746f] outline-none transition-colors focus:border-paper-fg focus-visible:outline-none";

export const labelDark = "mb-2 block text-small font-medium text-fg";
export const labelLight = "mb-2 block text-small font-medium text-paper-fg";
