export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-grid-pattern bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_100%,black_40%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(0,255,102,0.16),transparent_70%)]" />
        <div className="absolute -bottom-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-signal-500/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <span className="whitespace-nowrap font-mono text-sm font-bold tracking-tight text-white">
          online<span className="text-signal-500">-Agency</span>
          <span className="text-signal-500/70">.ai</span>
        </span>

        <p className="text-center font-sans text-[12.5px] text-white/35 sm:text-left">
          © {year} online-Agency.ai — Alle Rechte vorbehalten.
        </p>

        <div className="flex items-center gap-6 font-sans text-[12.5px] font-medium text-white/40">
          <a
            href="/impressum"
            data-cursor-hover
            className="transition-colors hover:text-signal-400"
          >
            Impressum
          </a>
          <a
            href="/datenschutz"
            data-cursor-hover
            className="transition-colors hover:text-signal-400"
          >
            Datenschutz
          </a>
        </div>
      </div>
    </footer>
  );
}
