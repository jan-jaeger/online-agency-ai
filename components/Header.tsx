"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import MenuOverlay from "./MenuOverlay";
import { LogoMark } from "./SiteRails";
import FunnelLink from "./ui/FunnelLink";
import { btnPrimary } from "@/lib/ui";


export function Wordmark() {
  return (
    <span className="whitespace-nowrap text-[1.0625rem] font-semibold tracking-[-0.01em] text-fg">
      online<span className="text-signal">-Agency</span>
      <span className="text-fg-muted">.ai</span>
    </span>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <header className="std-head relative z-30 border-b border-line">
      <div className="mx-auto flex h-[72px] max-w-content items-center justify-between gap-6 px-5 sm:px-8 lg:px-12 xl:max-w-none">
        <Link href="/" className="flex items-center gap-3" aria-label="online-Agency.ai – zur Startseite">
          <LogoMark className="text-fg xl:hidden" />
          <Wordmark />
        </Link>

        <div className="flex items-center gap-3">
          <FunnelLink magnetic className={`${btnPrimary} hidden min-h-11 px-5 py-2 text-[0.9375rem] sm:inline-flex`}>
            Kostenlose Analyse
          </FunnelLink>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="group flex min-h-11 items-center gap-3 rounded-sm border border-line-strong px-4 text-[0.9375rem] text-fg transition-colors hover:border-fg"
          >
            Menü
            <span aria-hidden="true" className="flex w-5 flex-col gap-[5px]">
              <span className="h-px w-5 bg-current" />
              <span className="h-px w-3 bg-signal transition-[width] duration-300 group-hover:w-5" />
            </span>
          </button>
        </div>
      </div>
      <MenuOverlay open={open} onClose={close} />
    </header>
  );
}
