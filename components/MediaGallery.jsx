"use client";

import { useState } from "react";

// Galerie partagée (accueil « Vidéos à la une », page Live) : un écran principal + des vignettes cliquables.
// Types de média : "video", "youtube", "image", "placeholder".

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" fill="#fff">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const fillStyle = { width: "100%", height: "100%", display: "block", objectFit: "contain", background: "#000" };

// Contenu de l'écran principal : une vidéo affichée par défaut est en autoplay muet + boucle ;
// après un clic sur une vignette, le média choisi (vidéo avec contrôles, embed YouTube ou photo).
// Le type « placeholder » affiche { title, text } en attendant un vrai média.
function ScreenContent({ item, chosen }) {
  if (item.type === "placeholder") {
    return (
      <div
        key={item.id}
        className="video-slot"
        style={{ width: "100%", height: "100%", margin: 0, padding: 16, flexDirection: "column", gap: 8 }}
      >
        <strong>{item.title}</strong>
        <span>{item.text}</span>
      </div>
    );
  }
  if (item.type === "youtube") {
    return (
      <iframe
        key={item.id}
        src={`${item.src}?autoplay=1`}
        title={item.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  if (item.type === "video") {
    return chosen ? (
      <video key={`${item.id}-chosen`} src={item.src} poster={item.thumb} autoPlay controls playsInline style={fillStyle} />
    ) : (
      <video key={item.id} src={item.src} poster={item.thumb} autoPlay muted loop playsInline style={fillStyle} />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img key={item.id} src={item.src} alt={item.title} style={fillStyle} />;
}

// defaultItem : média affiché avant tout clic (par défaut, la 1re vignette).
export function useMediaGallery(items, defaultItem = items[0]) {
  const [chosenId, setChosenId] = useState(null);
  const chosenItem = items.find((m) => m.id === chosenId);

  return {
    items,
    active: chosenItem ?? defaultItem,
    chosen: Boolean(chosenItem),
    select: setChosenId,
  };
}

export function MediaScreen({ gallery }) {
  return (
    <div className="featured featured--video">
      <ScreenContent item={gallery.active} chosen={gallery.chosen} />
    </div>
  );
}

export function MediaList({ gallery, label }) {
  return (
    <div className="vlist">
      <div className="col-label">{label}</div>
      {gallery.items.map((m) => {
        const isActive = m.id === gallery.active.id;
        const thumb = m.thumb || (m.type === "image" ? m.src : null);
        return (
          <button
            type="button"
            className="vitem"
            key={m.id}
            aria-pressed={isActive}
            onClick={() => gallery.select(m.id)}
            style={{
              font: "inherit",
              textAlign: "left",
              width: "100%",
              ...(isActive && {
                background: "rgba(255,255,255,.15)",
                borderColor: "var(--orange-600)",
              }),
            }}
          >
            <div className="vthumb" style={{ position: "relative", overflow: "hidden" }}>
              {thumb && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumb}
                  alt=""
                  loading="lazy"
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                />
              )}
              {m.type !== "image" && (
                <span style={{ position: "relative", display: "flex" }}>
                  <PlayIcon />
                </span>
              )}
            </div>
            <div>
              <div className="vt">{m.title}</div>
              <div className="vs">{m.kind}</div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
