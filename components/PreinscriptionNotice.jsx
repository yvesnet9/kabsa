"use client";

import { usePathname } from "next/navigation";

// Bandeau en haut du hero, affiché uniquement sur l'accueil.
export default function PreinscriptionNotice() {
  if (usePathname() !== "/") return null;

  return (
    <p
      style={{
        width: "fit-content",
        maxWidth: "calc(100% - 40px)",
        margin: "0 auto 24px",
        padding: "8px 20px",
        textAlign: "center",
        border: "1px solid var(--orange-600)",
        borderRadius: 10,
        color: "#fff",
      }}
    >
      <strong>📅 Pré-inscriptions ouvertes dès le 1ᵉʳ janvier 2027</strong>
    </p>
  );
}
