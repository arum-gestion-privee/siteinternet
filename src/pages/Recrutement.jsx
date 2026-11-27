import Seo from "../components/Seo.jsx";
import PageHero from "../components/PageHero.jsx";
import { JobForm } from "../components/Forms.jsx";
import { TEAM_PAGE, fr } from "../content/site.js";

export default function Recrutement() {
  return (
    <>
      <Seo title="Recrutement" description="Candidature spontanée chez ARUM Gestion Privée, société de conseil en gestion de patrimoine à Paris 8e." />
      <PageHero className="phero--accent-lead phero--lead-up" motif={false} motifTop kicker="Recrutement" title={fr("Vous souhaitez nous rejoindre ?")} lead={TEAM_PAGE.join} />
      <section className="section section--navy section--contact" data-step="Votre candidature">
        <div className="shell form-shell">
          <JobForm />
        </div>
      </section>
    </>
  );
}
