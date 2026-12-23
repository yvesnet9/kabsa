"use client";

import { MediaList, MediaScreen, useMediaGallery } from "@/components/MediaGallery";

// Lives précédents : vidéos déjà utilisées sur /sport/natation et /institutions/preparation-tournois.
// La 1re (Natation) s'affiche par défaut dans l'écran principal.
// Pour diffuser un live : { id: "live-en-cours", type: "youtube", src: "https://www.youtube.com/embed/ID", title: "…" }
const previousLives = [
  { id: "natation", type: "video", src: "/videos/piscine.mp4", thumb: "/videos/piscine.jpg", title: "Natation", kind: "Vidéo" },
  {
    id: "omnisport",
    type: "video",
    src: "/videos/salle-omnisports.mp4",
    thumb: "/videos/salle-omnisports.jpg",
    title: "Omnisport",
    kind: "Vidéo",
  },
];

export default function LivePage() {
  const gallery = useMediaGallery(previousLives);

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
