"use client";

import { useEffect, useState } from "react";

/**
 * Zwei Fassungen eines Bereichs. Ausgeliefert wird nur die Comic-Fassung (Standard).
 * Die alte Fassung (?stil=klassisch, nicht indexierbar) erscheint erst nach dem Laden,
 * dann wird die Comic-Fassung entfernt. So gibt es im HTML genau eine H1 und jedes
 * Formular und jeden Anker nur einmal.
 */
export default function Variant({ only, children }: { only: "comic" | "std"; children: React.ReactNode }) {
  const [show, setShow] = useState(only === "comic");
  useEffect(() => {
    const comic = document.documentElement.classList.contains("stil-comic");
    setShow(only === "comic" ? comic : !comic);
  }, [only]);
  if (!show) return null;
  return <div className={only === "comic" ? "v-comic" : "v-std"}>{children}</div>;
}
