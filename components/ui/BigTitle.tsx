/**
 * Große Abschnittsüberschrift: Schrift als Hauptbild. Erster Teil sehr fett,
 * zweiter Teil hauchdünn (Geist variabel). Beispiel: «Mehr Anfragen.» / «Von überall.»
 */
export default function BigTitle({
  as: Tag = "h2",
  id,
  bold,
  thin,
  size = "big",
  className = "",
}: {
  as?: "h1" | "h2" | "h3";
  id?: string;
  bold: React.ReactNode;
  thin?: React.ReactNode;
  size?: "big" | "display" | "section";
  className?: string;
}) {
  return (
    <Tag id={id} className={`${size === "big" ? "text-big" : size === "section" ? "text-[clamp(2.25rem,3.3vw,3.4rem)] leading-[1] tracking-[-0.04em]" : "text-display"} ${className}`}>
      <span className="bt-bold block font-[760]">{bold}</span>
      {thin ? (
        <>
          {" "}
          <span className="bt-thin block font-[200]">{thin}</span>
        </>
      ) : null}
    </Tag>
  );
}
