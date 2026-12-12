import { RoleGroup } from "@/components/ui/RoleAvatar";
import { Bubble } from "@/components/comic/Parts";

/**
 * Kopf der Rechtsseiten (Impressum, Datenschutz): Überschrift unverändert, daneben ein kleines
 * Comic-Panel «Das Kleingedruckte» mit Sprechblase der Rolle «Team». Kein Raster hinter Text.
 */
export default function RechtKopf({ titel }: { titel: string }) {
  return (
    <div className="recht-kopf grid grid-cols-[minmax(0,1fr)] items-end gap-10 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-7">
        <h1 className="text-h2 font-semibold text-fg [hyphens:manual]">{titel}</h1>
      </div>
      <figure className="recht-panel lg:col-span-5" aria-label="Das Kleingedruckte">
        <figcaption className="recht-panel-titel">Das Kleingedruckte</figcaption>
        <div className="recht-panel-szene">
          <Bubble by="Team" tail="unten-links" className="recht-blase">
            Muss sein, machen wir aber ordentlich.
          </Bubble>
          <RoleGroup size={44} className="recht-panel-team" />
        </div>
      </figure>
    </div>
  );
}
