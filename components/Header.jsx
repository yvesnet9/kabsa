"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import Image from "next/image";

// Ordre fourni par le proprio : 2 rangées (row: 1 ou 2), cls = style du bouton.
const NAV = [
  ["Accueil", "/", null, 1],
  ["Qui sommes-nous ?", "/qui-sommes-nous", null, 1],
  ["Services", "/services", null, 1],
  ["Infrastructures", "/infrastructures", null, 1],
  ["Sports ♀️♂️", "/sport", null, 1],
  ["Handisport ♿♀️♂️", "/handisport", "handi", 1],
  ["Sports enfants ♿🏃 ♀️♂️", "/sports-enfants", null, 1],
  ["Recherche d'un joueur", "/recherche-joueur", null, 1],
  ["Live", "/live", null, 2],
  ["Institutions & Fédérations", "/institutions", "cta cta-inst", 2],
  ["Formations", "/formation", null, 2],
  ["Compétitions dans le monde", "/competitions", null, 2],
  ["Droits & carrières", "/droits-carriere", null, 2],
  ["Devenir membre", "/devenir-membre", "cta cta-member", 2],
  ["Dons", "/dons", null, 2],
  ["Contact", "/contact", "cta", 2],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header>
      <div className="bar">
        <Link className="brand" href="/">
          <Image
            src="/kav.jpeg"
            alt="Logo KABSA"
            width={200}
            height={200}
            style={{ height: 64, width: "auto" }}
            priority
          />
          <span className="name">
            <b>KABSA</b>
            <span>KA Bruxelles Sport Académie</span>
          </span>
        </Link>
        <button className="burger" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
          ☰
        </button>
        <nav className={menuOpen ? "open" : ""}>
          {NAV.map(([label, href, cls, row], i) => (
            <Fragment key={href}>
              {row === 2 && NAV[i - 1][3] === 1 && (
                <span aria-hidden="true" className="basis-full h-0 max-[900px]:hidden" />
              )}
              <Link href={href} className={cls || undefined} onClick={() => setMenuOpen(false)}>
                {label}
              </Link>
            </Fragment>
          ))}
        </nav>
      </div>
    </header>
  );
}
