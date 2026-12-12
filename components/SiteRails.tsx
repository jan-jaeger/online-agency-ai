import Link from "next/link";
import SectionRail from "./SectionRail";
import { RoleGroup } from "./ui/RoleAvatar";
import FunnelLink from "./ui/FunnelLink";
import { SITE } from "@/lib/site";

/** Logo-Zeichen: Messbalken mit Signalpunkt (Weiterentwicklung des alten Prompt-Zeichens) */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" className={className}>
      <rect x="3" y="20" width="4" height="9" fill="currentColor" />
      <rect x="10" y="14" width="4" height="15" fill="currentColor" />
      <rect x="17" y="8" width="4" height="21" fill="currentColor" />
      <rect x="24" y="3" width="5" height="5" fill="var(--signal)" />
    </svg>
  );
}

/**
 * Desktop-Rahmen ab 1280 px: links Logo + Abschnittsnavigation mit Messlinie,
 * rechts schmale Kontaktleiste mit Foto, E-Mail und «Kostenlose Analyse».
 */
export default function SiteRails() {
  return (
    <>
      <aside className="std-rail fixed inset-y-0 left-0 z-40 hidden w-[var(--rail)] flex-col items-center border-r border-line bg-ink-950 py-6 xl:flex">
        <Link href="/" className="text-fg" aria-label="online-Agency.ai – zur Startseite">
          <LogoMark />
        </Link>
        <SectionRail />
      </aside>

      <aside
        aria-label="Kontakt zum Team"
        className="std-rail fixed inset-y-0 right-0 z-40 hidden w-[var(--rail)] flex-col items-center gap-5 border-l border-line bg-ink-950 py-6 xl:flex"
      >
        <Link href="/#team" className="flex flex-col items-center" aria-label="Das Netzwerk: wer bei uns arbeitet">
          <RoleGroup size={30} roles={["seo", "grafik"]} />
        </Link>
        <a
          href={`mailto:${SITE.email}`}
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-line text-fg-muted transition-colors hover:border-fg hover:text-fg"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20" width="18" height="18" fill="none">
            <rect x="2.5" y="4.5" width="15" height="11" stroke="currentColor" strokeWidth="1.5" />
            <path d="M3 5l7 6 7-6" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <span className="sr-only">E-Mail an das Team: {SITE.email}</span>
        </a>
        <FunnelLink className="mt-auto flex w-12 items-center justify-center btn-p rounded-sm bg-signal py-5 text-[0.9375rem] font-semibold text-on-signal transition-colors hover:bg-signal-strong [writing-mode:vertical-rl] rotate-180">
          Kostenlose Analyse
        </FunnelLink>
      </aside>
    </>
  );
}
