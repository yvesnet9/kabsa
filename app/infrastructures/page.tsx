"use client";

import { useEffect } from "react";
import BackButton from "@/components/BackButton";
import VideoSlot from "@/components/VideoSlot";

export default function InfrastructuresPage() {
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
      { threshold: 0.12 },
    );
    document.querySelectorAll(".kabsa .reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="info-block reveal" id="infrastructures">
      <div className="wrap">
        <BackButton />
        <h2>Nos infrastructures et celles de nos partenaires</h2>

        <div className="disc-layout">
          <div className="disc-main">
            <p className="lede">
              KABSA s&apos;appuie sur ses propres espaces et sur un réseau d&apos;infrastructures
              partenaires accessibles à Bruxelles, pensés pour la performance, le loisir et
              l&apos;accueil de tous les pratiquants : adultes 🏃, enfants 🧒, publics féminins ♀️,
              masculins ♂️ et personnes en situation de handicap ♿.
            </p>

            <h3 className="rf-blocktitle rf-blocktitle--2">🏀 Salle Omnisports</h3>
            <p className="lede">
              Un vaste espace intérieur modulable et homologué, doté d&apos;un sol sportif
              amortissant et de tracés adaptés aux compétitions comme aux entraînements quotidiens.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Principaux sports pratiqués</strong>{" "}: Basketball 🏀, Handball 🤾,
                Volleyball 🏐, Badminton 🏸, Futsal ⚽, Tennis de table 🏓.
              </li>
              <li>
                <strong>Accessibilité &amp; Publics</strong>{" "}: Accès de plain-pied ♿ permettant
                la pratique du handibasket et du volley assis. Créneaux dédiés aux écoles et aux
                jeunes 🧒.
              </li>
            </ul>

            <h3 className="rf-blocktitle rf-blocktitle--2">⚽ Terrain Externe de Football</h3>
            <p className="lede">
              Un terrain aux dimensions réglementaires équipé d&apos;un éclairage performant pour
              les sessions en soirée et d&apos;un revêtement résistant aux intempéries.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Principaux sports pratiqués</strong>{" "}: Football à 11 ⚽, Football à 7 / à
                5, Rugby 🏉, Préparation athlétique et course 🏃.
              </li>
              <li>
                <strong>Accessibilité &amp; Publics</strong>{" "}: Cheminements stabilisés et accès
                direct aux abords du terrain pour les personnes à mobilité réduite ♿. Accueil des
                sections jeunes 🧒, féminines ♀️ et masculines ♂️.
              </li>
            </ul>

            <h3 className="rf-blocktitle rf-blocktitle--2">🏊 Piscine Olympique</h3>
            <p className="lede">
              Un bassin de 50 mètres à température régulée, équipé de lignes d&apos;eau anti-vagues
              et d&apos;un affichage électronique pour la compétition, l&apos;entraînement et le
              loisir.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Principaux sports pratiqués</strong>{" "}: Natation sportive 🏊, Water-polo
                🤽, Natation artistique, Plongée sous-marine 🤿, Aquagym.
              </li>
              <li>
                <strong>Accessibilité &amp; Publics</strong>{" "}: Mise à l&apos;eau autonome ou
                assistée grâce à un siège élévateur hydraulique ♿. Lignes réservées à
                l&apos;apprentissage pour les enfants 🧒 et les adultes 🏃.
              </li>
            </ul>

            <h3 className="rf-blocktitle rf-blocktitle--2">🏋️ Salle de Préparation Physique</h3>
            <p className="lede">
              Un plateau technique complet réunissant machines guidées, poids libres et espace
              cardio-training pour le renforcement musculaire et la rééducation.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Principaux sports pratiqués</strong>{" "}: Musculation 🏋️, Haltérophilie,
                Cardio-training 🚴, Fitness / Cross-training 🤸, Réathlétisation.
              </li>
              <li>
                <strong>Accessibilité &amp; Publics</strong>{" "}: Postes de travail ergonomiques et
                espaces de circulation larges adaptés aux fauteuils roulants ♿. Suivi personnalisé
                pour sportifs valides 🏃 et handisport 🧑‍🦽.
              </li>
            </ul>

            <h3 className="rf-blocktitle rf-blocktitle--2">🚿 Vestiaires &amp; Sanitaires Adaptés</h3>
            <p className="lede">
              Des espaces hygiéniques modernes, sécurisés et distincts pour garantir le confort et
              l&apos;intimité de chacun avant et après l&apos;effort.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Équipements</strong>{" "}: Vestiaires collectifs et cabines individuelles
                répartis par sections (femmes ♀️, hommes ♂️, groupes enfants 🧒), casiers sécurisés
                et espace de change.
              </li>
              <li>
                <strong>Accessibilité PMR ♿</strong>{" "}: Cabines spacieuses de plain-pied avec aire
                de rotation pour fauteuil roulant, douches à l&apos;italienne équipées de sièges
                rabattables, barres d&apos;appui ergonomiques et sanitaires adaptés.
              </li>
            </ul>

            <h3 className="rf-blocktitle rf-blocktitle--2">
              🤝 Accueil du Public &amp; Espaces de Vie
            </h3>
            <p className="lede">
              Un hall central lumineux et convivial conçu pour orienter, informer et accueillir
              confortablement les sportifs, les familles et les spectateurs.
            </p>
            <ul className="lede disc-arrow-list">
              <li>
                <strong>Services &amp; Espaces</strong>{" "}: Point d&apos;accueil et billetterie ℹ️,
                tribunes panoramiques, espace détente / cafétéria ☕, salle de réunion et poste de
                secours 🩹.
              </li>
              <li>
                <strong>Accessibilité &amp; Publics</strong>{" "}: Comptoir d&apos;accueil abaissé,
                ascenseurs desservant tous les niveaux, places de parking réservées à l&apos;entrée
                et emplacements dédiés dans les gradins ♿.
              </li>
            </ul>
          </div>
          <aside className="disc-media">
            <div className="info-card">
              <h3>🏀 Salle Omnisports</h3>
              <VideoSlot />
            </div>
            <div className="info-card">
              <h3>⚽ Terrain Externe de Football</h3>
              <VideoSlot />
            </div>
            <div className="info-card">
              <h3>🏊 Piscine Olympique</h3>
              <VideoSlot />
            </div>
            <div className="info-card">
              <h3>🏋️ Salle de Préparation Physique</h3>
              <VideoSlot />
            </div>
            <div className="info-card">
              <h3>🚿 Vestiaires &amp; Sanitaires Adaptés</h3>
              <VideoSlot />
            </div>
            <div className="info-card">
              <h3>🤝 Accueil du Public &amp; Espaces de Vie</h3>
              <VideoSlot />
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
