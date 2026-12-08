"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function SportsEnfantsPage() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".kabsa .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="info-block reveal" id="sports-enfants">
      <div className="wrap">
        <h2>Sports enfants ♿🏃 ♀️♂️</h2>
        <div className="info-card">
          <p>Contenu à venir</p>
        </div>
        <Link href="/contact" className="info-cta">
          Nous contacter
        </Link>
      </div>
    </section>
  );
}
