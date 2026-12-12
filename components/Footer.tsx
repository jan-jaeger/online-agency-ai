import Link from "next/link";
import { Wordmark } from "./Header";
import FunnelLink from "./ui/FunnelLink";
import Arrow from "./ui/Arrow";
import { SITE } from "@/lib/site";
import { CookieButton } from "./comic/FooterParts";
import { btnPrimary } from "@/lib/ui";

const NAV = [
  { label: "Ablauf", href: "/#ablauf" },
  { label: "Leistungen", href: "/#leistungen" },
  { label: "Grafik & Design", href: "/grafikdesign" },
  { label: "Prüfen", href: "/#pruefen" },
  { label: "Das bekommst du", href: "/#bekommst" },
  { label: "Das Netzwerk", href: "/#team" },
  { label: "Häufige Fragen", href: "/#fragen" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink-900">
      <div className="mx-auto max-w-content px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-h2 font-semibold text-fg">Fragen vorab? Schreib uns.</h2>
            <p className="mt-5 max-w-prose text-body text-fg-muted">
              Du bekommst {SITE.responseTime} eine erste Rückmeldung – von einem Menschen aus unserem Team, nicht
              von einem Ticketsystem.
            </p>
          </div>
          <div className="flex flex-col gap-4 lg:col-span-5 lg:items-start lg:justify-end">
            <a
              href={`mailto:${SITE.email}`}
              className="group inline-flex items-center gap-3 text-[1.375rem] font-medium tracking-[-0.01em] text-fg underline decoration-line-strong decoration-1 underline-offset-8 transition-colors hover:decoration-signal"
            >
              {SITE.email}
            </a>
            <FunnelLink magnetic className={btnPrimary}>
              Kostenlose Analyse anfragen
              <Arrow />
            </FunnelLink>
          </div>
        </div>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark />
            <p className="mt-4 max-w-[30ch] text-small leading-relaxed text-fg-muted">
              Ortsunabhängiges Netzwerk von Spezialisten für SEO, Google Ads, Webdesign und Onlineshops.
            </p>
          </div>
          <nav aria-label="Seiten" className="lg:col-span-4">
            <p className="text-small font-medium text-fg">Auf dieser Seite</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-small text-fg-muted transition-colors hover:text-fg">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Rechtliches" className="lg:col-span-3">
            <p className="text-small font-medium text-fg">Rechtliches</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link href="/impressum" className="text-small text-fg-muted transition-colors hover:text-fg">
                  Impressum
                </Link>
              </li>
              <li>
                <Link href="/datenschutz" className="text-small text-fg-muted transition-colors hover:text-fg">
                  Datenschutz
                </Link>
              </li>
              <li>
                <CookieButton className="min-h-6 text-left text-small text-fg-muted transition-colors hover:text-fg" />
              </li>
              <li>
                <Link href="/standorte" className="text-small text-fg-muted transition-colors hover:text-fg">
                  Standorte
                </Link>
              </li>
              <li>
                <Link href="/unternehmensprofil" className="text-small text-fg-muted transition-colors hover:text-fg">
                  Unternehmensprofil
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-14 text-[0.875rem] text-fg-subtle">
          © {year} {SITE.brand}
        </p>
      </div>
    </footer>
  );
}
