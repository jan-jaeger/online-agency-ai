import FunnelLink from "./ui/FunnelLink";
import Arrow from "./ui/Arrow";
import { btnPrimary } from "@/lib/ui";

interface InlineCtaProps {
  text: string;
}

export default function InlineCta({ text }: InlineCtaProps) {
  return (
    <div className="ca-panel ca-panel-flach mt-14 flex flex-col gap-5 rounded-md border border-line px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <p className="text-body text-fg">{text}</p>
      <FunnelLink className={`group shrink-0 ${btnPrimary}`}>
        Kostenlose Analyse starten
        <Arrow className="transition-transform group-hover:translate-x-1" />
      </FunnelLink>
    </div>
  );
}
