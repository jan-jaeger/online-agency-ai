"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import FunnelLink from "./ui/FunnelLink";
import MenuVis from "./visuals/MenuVis";
import { btnPrimary } from "@/lib/ui";
import { SITE } from "@/lib/site";

const ITEMS: { label: string; href: string; vis: string }[] = [
  { label: "Ablauf", href: "/#ablauf", vis: "ablauf" },
  { label: "Leistungen", href: "/#leistungen", vis: "leistungen" },
  { label: "Grafik & Design", href: "/grafikdesign", vis: "grafik" },
  { label: "Prüfen", href: "/#pruefen", vis: "pruefen" },
  { label: "Das bekommst du", href: "/#bekommst", vis: "bekommst" },
  { label: "Warum wir", href: "/#warum", vis: "warum" },
  { label: "Das Netzwerk", href: "/#team", vis: "team" },
  { label: "Fragen", href: "/#fragen", vis: "fragen" },
];

/**
 * Vollbild-Menü: große Menüpunkte, beim Darüberfahren erscheint daneben ein
 * kleines Live-Visual zum Punkt (Linien-Zeichnung, keine Fotos). Natives <dialog>:
 * Fokus bleibt im Menü, Esc und Klick auf die freie Fläche schließen.
 */
export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);
  const [hl, setHl] = useState<number | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      opener.current = document.activeElement;
      setHl(null);
      d.showModal();
      document.documentElement.classList.add("overlay-open");
    } else if (!open && d.open) d.close();
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onDialogClose = () => {
      document.documentElement.classList.remove("overlay-open");
      (opener.current as HTMLElement | null)?.focus?.({ preventScroll: true });
      onClose();
    };
    d.addEventListener("close", onDialogClose);
    return () => d.removeEventListener("close", onDialogClose);
  }, [onClose]);

  useEffect(() => {
    if (ref.current?.open) ref.current.close();
  }, [pathname]);

  const close = () => ref.current?.close();
  const hover = hl ?? 0;
  const item = ITEMS[hover];

  return (
    <dialog
      ref={ref}
      aria-label="Menü"
      className="menu m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto bg-ink-950 p-0 text-fg"
      onClick={(e) => {
        const t = e.target as HTMLElement;
        if (t === e.currentTarget || t.dataset.menuBg !== undefined) close();
      }}
    >
      <div data-menu-bg className="mx-auto flex min-h-full max-w-[1440px] flex-col px-5 sm:px-8 lg:px-12 xl:px-[calc(var(--rail)+3rem)]">
        <div className="flex h-[72px] shrink-0 items-center justify-between">
          <span className="whitespace-nowrap text-[1.0625rem] font-semibold tracking-[-0.01em]">
            online<span className="text-signal">-Agency</span>
            <span className="text-fg-muted">.ai</span>
          </span>
          <button
            type="button"
            onClick={close}
            className="flex min-h-11 items-center gap-2 rounded-sm border border-line-strong px-4 text-[0.9375rem] transition-colors hover:border-fg"
          >
            Schließen
            <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16" fill="none">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>

        <div data-menu-bg className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-12">
          <nav aria-label="Hauptnavigation" className="lg:col-span-7">
            <ol>
              {ITEMS.map((it, i) => (
                <li key={it.href} className="menu-item" style={{ ["--i" as string]: i }}>
                  <Link
                    href={it.href}
                    onClick={close}
                    onMouseEnter={() => setHl(i)}
                    onFocus={() => setHl(i)}
                    className={`group flex items-baseline gap-4 py-1 text-[clamp(2.25rem,5vw,4.75rem)] leading-[1.04] tracking-[-0.045em] transition-colors duration-300 ${
                      hl === i ? "font-[200] text-signal" : "font-[760] text-fg"
                    }`}
                  >
                    <span className="w-8 shrink-0 font-mono text-mono-sm font-normal tracking-normal text-fg-subtle">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {it.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          {/* Vorschau (nur Desktop) */}
          <div aria-hidden="true" className="menu-fade relative hidden aspect-[4/5] max-h-[62vh] w-full overflow-hidden rounded-md lg:col-span-5 lg:block">
            {open &&
              ITEMS.map((it, i) => (
                <div key={it.href} className={`grid-panel absolute inset-0 p-6 transition-opacity duration-500 ${hover === i ? "opacity-100" : "opacity-0"}`}>
                  <MenuVis id={it.vis} play={hover === i} />
                </div>
              ))}
            <p className="absolute bottom-4 left-4 rounded-sm bg-ink-950/85 px-3 py-1.5 font-mono text-mono-sm text-fg">
              {String(hover + 1).padStart(2, "0")} · {item.label}
            </p>
          </div>
        </div>

        <div className="menu-fade flex flex-col gap-4 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href={`mailto:${SITE.email}`} className="text-[1rem] text-fg-muted transition-colors hover:text-fg">
              {SITE.email}
            </a>
            {/* kleiner Punkt «Über uns»: Faktenseite */}
            <Link href="/unternehmensprofil" onClick={close} className="text-[1rem] text-fg-muted underline underline-offset-4 transition-colors hover:text-fg">
              Über uns: Unternehmensprofil
            </Link>
          </div>
          <span onClickCapture={close}>
            <FunnelLink className={btnPrimary}>Kostenlose Analyse</FunnelLink>
          </span>
        </div>
      </div>
    </dialog>
  );
}
