"use client";

import { useEffect } from "react";

export default function QuiSommesNousPage() {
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
    <section className="info-block reveal" id="apropos">
      <div className="wrap">
        <h2>Le mot du Fondateur</h2>
        <p className="edito-quote">
          « Le sport ne doit exclure personne. Il doit être le moteur de notre dépassement collectif et le levier de notre inclusion. »
        </p>
        <p className="lede">
          Aujourd&apos;hui, en Belgique comme à l&apos;international, des milliers de jeunes partagent une même passion pour la discipline sportive, une même rigueur à l&apos;entraînement et une même ambition d&apos;excellence. Pourtant, des barrières structurelles persistent entre les athlètes valides et les sportifs en situation de handicap. Le manque d&apos;infrastructures adaptées, l&apos;absence de filières de formation inclusives et le cloisonnement des parcours professionnels freinent encore l&apos;épanouissement de nombreux talents.
        </p>
        <p className="lede">
          Fondée le 28 mai 2026 à Bruxelles, l&apos;ASBL KA BRUXELLES SPORT ACADEMIE (« KABSA », sous l&apos;identité « KAV sport ») a pour mission d&apos;apporter une réponse concrète et durable à ces enjeux.
        </p>
        <p className="lede">
          Notre ambition est d&apos;ériger la mixité en véritable levier de performance. En réunissant des jeunes de 5 à 30 ans, valides et en situation de handicap, au sein des mêmes infrastructures et des mêmes programmes, nous développons un écosystème novateur. Au-delà de la pratique sportive, KABSA déploie un accompagnement quotidien de 2 à 4 heures articulé autour de trois piliers : le bien-être, la haute performance et la structuration d&apos;un projet de carrière professionnelle. L&apos;association met ainsi son expertise au service des athlètes et des institutions sportives.
        </p>
        <p className="lede">
          En janvier 2027, KABSA inaugurera officiellement ses activités à Bruxelles avec une vocation internationale. La réussite de ce projet d&apos;intérêt général repose sur la mobilisation d&apos;acteurs engagés. Pour doter cette jeunesse d&apos;infrastructures de pointe — stades, piscines et équipements spécialisés —, nous recherchons des partenaires stratégiques.
        </p>
        <p className="lede">
          S&apos;engager aux côtés de KABSA représente bien plus qu&apos;un simple parrainage sportif : c&apos;est un investissement à fort impact sociétal. C&apos;est l&apos;opportunité d&apos;ancrer votre démarche RSE dans une initiative concrète en faveur de la diversité, de l&apos;égalité des chances et de l&apos;excellence.
        </p>
        <p className="edito-punch">Ensemble, redéfinissons les standards du sport de demain.</p>
        <p className="edito-sign">
          KAMGA Amandin<br />
          Le Fondateur<br />
          <span>ASBL KABSA</span>
        </p>

        <h3 className="rf-blocktitle rf-blocktitle--2">Organigramme</h3>
        <div className="orga-slot">Organigramme à venir</div>
      </div>
    </section>
  );
}
