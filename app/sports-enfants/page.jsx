"use client";

import { useEffect } from "react";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import DisciplineTabs from "@/components/DisciplineTabs";
import VideoSlot from "@/components/VideoSlot";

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

  const mediaColumn = (
    <aside className="disc-media">
      <div className="info-card">
        <h3>Présentation</h3>
        <p>Découvrez l&apos;Académie KABSA.</p>
        <VideoSlot />
      </div>
      <div className="info-card">
        <h3>Entraînements</h3>
        <p>Exercices techniques, tactiques et préparation physique.</p>
        <VideoSlot />
      </div>
      <div className="info-card">
        <h3>En images</h3>
        <p>Moments forts et coulisses du club.</p>
        <VideoSlot />
      </div>
      <div className="info-card">
        <h3>Événements multisports</h3>
        <p>Moments forts de la vie de l&apos;académie.</p>
        <VideoSlot />
      </div>
      <div className="info-card">
        <h3>À découvrir</h3>
        <p>D&apos;autres vidéos à venir bientôt.</p>
        <VideoSlot />
      </div>
      <div className="info-card">
        <h3>Encadrants KABSA</h3>
        <p>Parcours des encadrants de l&apos;académie.</p>
        <VideoSlot />
      </div>
    </aside>
  );

  const contactCta = (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 6 }}>
      <Link href="/contact" className="info-cta">
        Nous contacter
      </Link>
    </div>
  );

  const presentationContent = (
    <>
      <div className="disc-layout">
        <div className="disc-main">
          <h3 className="rf-blocktitle">
            🌟 Sports Enfants : l&apos;éveil, le jeu et l&apos;inclusion dès le plus jeune âge !
          </h3>
          <p className="lede">
            À la KA BRUXELLES SPORT ACADEMIE asbl, nous sommes convaincus que le sport est un
            langage universel et un formidable levier d&apos;épanouissement et de cohésion
            sociale. Notre section dédiée aux enfants accueille tous les jeunes Bruxellois,
            valides et en situation de handicap physique, dans un environnement bienveillant,
            sécurisé et adapté à chacun.
          </p>
          <p className="lede">
            L&apos;objectif ? Faire découvrir le plaisir du mouvement, apprendre à canaliser son
            énergie, briser les barrières dès l&apos;enfance et accompagner chaque jeune talent à
            son rythme, dans la joie et le partage.
          </p>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🧭 Les étapes d&apos;orientation sportive (de 5 à 10 ans)
          </h3>
          <p className="lede">
            Entre 5 et 10 ans, l&apos;enfant développe sa motricité, son équilibre, sa souplesse
            et sa confiance en lui. Nos éducateurs et coachs spécialisés accompagnent chaque
            enfant à travers un parcours progressif en trois étapes clés :
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>🌱 5 à 6 ans — L&apos;éveil moteur, gymnique et aquatique</strong>{" "}:
              À travers des parcours ludiques au sol, des roulades, des jeux d&apos;opposition
              doux et des séances de familiarisation dans l&apos;eau, l&apos;enfant apprend à
              connaître son corps, à se situer dans l&apos;espace et à canaliser son énergie tout
              en s&apos;amusant.
            </li>
            <li>
              <strong>🚀 7 à 8 ans — L&apos;initiation multisports</strong>{" "}:
              L&apos;enfant explore différentes disciplines gymniques, terrestres, aquatiques et
              martiales. Cette phase stimule son agilité, sa discipline, sa précision et
              l&apos;esprit d&apos;équipe, tout en respectant les capacités et le rythme de
              chacun.
            </li>
            <li>
              <strong>🎯 9 à 10 ans — L&apos;orientation et la spécialisation douce</strong>{" "}:
              Grâce au suivi personnalisé de notre équipe technique, l&apos;enfant identifie ses
              affinités naturelles et ses points forts pour s&apos;orienter progressivement vers
              la famille de sports qui lui correspond le mieux.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🤸 Catégorie 1 : la « Gymnastique » et la maîtrise corporelle
          </h3>
          <p className="lede">
            Véritable « école du mouvement », la gymnastique est idéale dès le plus jeune âge pour
            développer l&apos;agilité, la souplesse et la conscience de son corps dans
            l&apos;espace. Adaptée aux capacités motrices de chaque enfant, elle constitue une
            base solide pour toutes les autres disciplines sportives.
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>Disciplines proposées</strong>{" "}:
              Baby-gym / éveil gymnique, gymnastique au sol, parcours d&apos;équilibre (poutre
              basse, mini-trampoline) et gymnastique adaptée.
            </li>
            <li>
              <strong>Compétences développées</strong>{" "}:
              Équilibre, souplesse, posture, gainage, coordination globale et confiance en ses
              capacités physiques.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            ⚽ Catégorie 2 : les sports d&apos;orientation vers les « Jeux aux Pieds »
          </h3>
          <p className="lede">
            Pour les enfants qui aiment courir, dribbler, viser et développer leur agilité des
            membres inférieurs, cette catégorie met l&apos;accent sur les appuis, l&apos;équilibre
            dynamique et le jeu collectif au sol.
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>Disciplines proposées</strong>{" "}:
              Football, Cécifoot (initiation adaptée), Futsal, Athlétisme (course, sauts) et
              parcours d&apos;agilité.
            </li>
            <li>
              <strong>Compétences développées</strong>{" "}:
              Coordination œil-pied, vitesse, équilibre, repérage spatial et esprit d&apos;équipe.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🏀 Catégorie 3 : les sports d&apos;orientation vers les « Jeux aux Mains »
          </h3>
          <p className="lede">
            Idéale pour développer la précision, la dextérité, la force du haut du corps et la
            coordination, cette catégorie est particulièrement inclusive et accessible à tous,
            notamment pour la pratique en fauteuil ou debout.
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>Disciplines proposées</strong>{" "}:
              Basket-ball, Basket-fauteuil (initiation), Handball, Volley-ball assis et jeux
              d&apos;adresse / de lancer.
            </li>
            <li>
              <strong>Compétences développées</strong>{" "}:
              Coordination œil-main, adresse, maîtrise du ballon, réflexes et coopération.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🏊 Catégorie 4 : les sports aquatiques et la « Natation »
          </h3>
          <p className="lede">
            Discipline complète par excellence, la natation permet de faire travailler
            l&apos;ensemble du corps (bras et jambes) en apesanteur. L&apos;eau offre une liberté
            de mouvement unique, particulièrement bénéfique pour l&apos;autonomie, la rééducation
            et le bien-être des enfants en situation de handicap physique.
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>Disciplines proposées</strong>{" "}:
              Accoutumance à l&apos;eau, apprentissage de la natation (nage libre, dos, brasse) et
              parcours aquatiques ludiques.
            </li>
            <li>
              <strong>Compétences développées</strong>{" "}:
              Coordination globale (membres supérieurs et inférieurs), respiration, confiance en
              soi, autonomie et renforcement musculaire doux.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🥋 Catégorie 5 : les « Arts Martiaux » et la maîtrise de l&apos;énergie
          </h3>
          <p className="lede">
            Parfaits pour aider les enfants débordants d&apos;énergie ou en manque
            d&apos;assurance, les arts martiaux offrent un cadre structurant fondé sur le respect
            et la discipline. Adaptés aux capacités de chaque enfant, ils permettent
            d&apos;apprendre à maîtriser son corps et ses émotions sans agressivité.
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>Disciplines proposées</strong>{" "}:
              Judo (jeux d&apos;équilibre et de chute), Karaté, Taekwondo (initiation technique et
              souplesse) et parcours de motricité martiale.
            </li>
            <li>
              <strong>Compétences développées</strong>{" "}:
              Contrôle de l&apos;énergie, concentration, maîtrise de soi, respect des règles et
              d&apos;autrui, souplesse et confiance en soi.
            </li>
          </ul>

          <h3 className="rf-blocktitle rf-blocktitle--2">
            🎓 Et après 10 ans ? La suite du parcours à l&apos;Académie !
          </h3>
          <p className="lede">
            Parce que chaque jeune athlète grandit et que ses ambitions évoluent, la KA BRUXELLES
            SPORT ACADEMIE assure une continuité vers le sport-santé ou la compétition de haut
            niveau.
          </p>
          <p className="lede">
            Votre enfant a plus de 10 ans ou souhaite découvrir la suite de nos programmes ?
            Poursuivez l&apos;aventure en consultant nos sections dédiées aux plus grands :
          </p>
          <ul className="lede disc-arrow-list">
            <li>
              <strong>👉 Sports Jeunes &amp; Adultes (15 – 18 ans)</strong>{" "}:
              pôle perfectionnement, détection de talents et préparation physique.
            </li>
            <li>
              <strong>👉 Sports Adultes (18 ans et plus)</strong>{" "}:
              loisir bien-être, sport-santé et filière compétition nationale / internationale.
            </li>
          </ul>
          {contactCta}
        </div>

        {mediaColumn}
      </div>
    </>
  );

  const comingSoonContent = <p className="lede tab-placeholder">Contenu à venir.</p>;

  const tabs = [
    { id: "presentation", label: "Présentation", content: presentationContent },
    { id: "accessibilite", label: "Accessibilité & pratique", content: comingSoonContent },
    { id: "infrastructures", label: "Infrastructures", content: comingSoonContent },
    { id: "horaires-tarifs", label: "Horaires & tarifs", content: comingSoonContent },
    { id: "type-entrainement", label: "Type d'entraînement", content: comingSoonContent },
  ];

  return (
    <section className="info-block reveal" id="sports-enfants">
      <div className="wrap">
        <BackButton />
        <h2>Sports enfants ♿🏃 ♀️♂️</h2>

        <DisciplineTabs tabs={tabs} defaultTabId="presentation" />
      </div>
    </section>
  );
}
