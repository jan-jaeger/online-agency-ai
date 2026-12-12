/** Schlichter Linien-Pfeil (1,5 px), dekorativ */
export default function Arrow({ className = "", dir = "right" }: { className?: string; dir?: "right" | "down" | "up" }) {
  const rotate = dir === "down" ? "rotate(90 10 10)" : dir === "up" ? "rotate(-90 10 10)" : undefined;
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="none" className={className}>
      <g transform={rotate}>
        <path d="M3 10h13M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
      </g>
    </svg>
  );
}
