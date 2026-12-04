import Seo from "../components/Seo.jsx";
import { MotifHero } from "../components/PageHero.jsx";
import { useArrive } from "../components/useArrive.js";
import "../components/PageHero.css"; // rubrique, phrase d'accroche, apparitions
import { Partners, Portrait, CtaBand } from "../components/Sections.jsx";
import { APPROACH, fr } from "../content/site.js";

/*
 * Ouverture « phrase » sur le grand symbole, puis la démarche en trois temps.
 */
// début de chaque temps mis en gras (texte d'origine)
const BOLD = {
  "01": fr("Il est d'abord indispensable que vous nous accordiez du temps pour nous expliquer la composition de votre patrimoine, ses origines et ce que vous souhaitez en faire."),
  "02": fr("Nous mettons ensemble en œuvre votre stratégie patrimoniale"),
  "03": fr("Notre offre d'ingénierie financière se traduit par un conseil sur-mesure"),
};

export default function AgirEnConfiance() {
  // la présentation de l'offre n'arrive, en fondu, qu'une fois le défilement commencé
  useArrive(".first-in", { afterScroll: true });
  return (
    <>
      <Seo
        title="Agir en confiance"
        description="Expertise, approche transversale, sur-mesure : la démarche en trois temps d’ARUM Gestion Privée, votre family-office."
      />
      <MotifHero
        title="Agir en confiance"
        line1="Construire, protéger, développer et transmettre"
        line2="votre patrimoine familial et professionnel"
      />

      <section className="section section--navy">
        <div className="shell">
          {/* construit comme « Discernement » de Hottinger Gaultier : filet, grand titre, texte,
              puis les trois temps en grandes phrases centrées qui s'éclairent au passage */}
          <div className="approach first-in" data-step="Une démarche en 3 temps">
            <p className="approach__intro">{APPROACH.lead[0]}</p>
            <blockquote className="approach__quote">
              <p>{APPROACH.offerTitle}</p>
            </blockquote>
            {/* le texte de l'approche à gauche, Anne-Laure et Sandrine à droite */}
            <div className="approach__duo">
              <div className="approach__left">
                <p>{APPROACH.lead[1]}</p>
                <p className="approach__fo">{APPROACH.familyOffice}</p>
              </div>
              <Portrait photo={APPROACH.offerPhoto.photo} names={APPROACH.offerPhoto.names} roles="Présidente et Directeur des Investissements" />
            </div>
          </div>

          <ol className="phrases">
            {APPROACH.steps.map((s) => (
              <li key={s.n} className="phrase" data-step={s.title}>
                <span className="phrase__n">{s.n}</span>
                <h3 className="phrase__title">{s.title}</h3>
                <div className="phrase__text">
                  {s.text.map((p, i) => {
                    // début en gras dans le premier paragraphe, dernier paragraphe en italique
                    const lead = BOLD[s.n];
                    if (i === 0 && lead && p.startsWith(lead))
                      return (
                        <p key={p}>
                          <strong>{lead}</strong>
                          {p.slice(lead.length)}
                        </p>
                      );
                    return (
                      <p key={p} className={i === s.text.length - 1 ? "phrase__end" : undefined}>
                        {p}
                      </p>
                    );
                  })}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section--navy partners-sec" data-step="Ils nous font confiance">
        <div className="shell">
          <div className="section__head reveal">
            <h2>Ils nous font confiance</h2>
          </div>
          <Partners />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
