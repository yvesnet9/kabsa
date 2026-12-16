"use client";

import { MediaList, MediaScreen, useMediaGallery } from "@/components/MediaGallery";

// Écran principal tant qu'aucun live n'est en cours.
// Pour diffuser un live : { id: "live-en-cours", type: "youtube", src: "https://www.youtube.com/embed/ID", title: "…" }
const currentLive = {
  id: "aucun-live",
  type: "placeholder",
  title: "Aucun live en cours pour le moment",
  text: "Prochain live à venir",
};

// Lives précédents : remplacer chaque placeholder par { type: "youtube", src, thumb, title, kind }
// quand les liens seront fournis.
const previousLives = [1, 2, 3, 4].map((n) => ({
  id: `live-${n}`,
  type: "placeholder",
  title: `Live ${n} — Titre · date`,
  text: "Rediffusion à venir",
  kind: "Rediffusion à venir",
}));

export default function LivePage() {
  const gallery = useMediaGallery(previousLives, currentLive);

  return (
    <section className="hero" id="live">
      <div className="wrap min-[901px]:grid-cols-[1fr_260px]!">
        <div className="center">
          <h1>🔴 Live KABSA</h1>
          <p className="lead">
            Suivez en direct les matchs, événements et temps forts de KABSA — et retrouvez ici les
            rediffusions de nos lives précédents.
          </p>
          <MediaScreen gallery={gallery} />
        </div>

        <MediaList gallery={gallery} label="Lives précédents" />
      </div>
    </section>
  );
}
