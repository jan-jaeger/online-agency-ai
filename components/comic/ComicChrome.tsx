import Variant from "./Variant";
import ComicHeader from "./ComicHeader";
import ComicCursor from "./ComicCursor";
import ComicRails, { ComicMobileBar } from "./ComicRails";

/**
 * Rahmen auf allen Seiten (Kopf, Kapitelregister, Sidekick, Handy-Leiste).
 * Nur bei ?stil=klassisch wird er entfernt; dann gelten Header, SiteRails und MobileBar.
 */
export default function ComicChrome() {
  return (
    <Variant only="comic">
      <ComicHeader />
      <ComicRails />
      <ComicMobileBar />
      <ComicCursor />
    </Variant>
  );
}
