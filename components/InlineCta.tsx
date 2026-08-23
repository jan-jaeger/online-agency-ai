interface InlineCtaProps {
  text: string;
}

export default function InlineCta({ text }: InlineCtaProps) {
  return (
    <div className="mx-auto mt-14 flex max-w-2xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
      <p className="font-mono text-[13.5px] text-white/60">{text}</p>
      <a
        href="#analyse"
        data-cursor-hover
        className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-signal-500/40 bg-signal-500/10 px-5 py-2.5 font-mono text-[12.5px] font-semibold text-signal-400 transition-all hover:border-signal-500 hover:bg-signal-500/20 hover:shadow-glow-sm"
      >
        Kostenlose Analyse starten
        <span
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </a>
    </div>
  );
}
