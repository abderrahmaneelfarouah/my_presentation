import { ArrowRight } from 'lucide-react';

const principles = [
  {
    title: 'Un seul interlocuteur',
    desc: "Vous parlez à la personne qui écrit le code, de la première discussion à la mise en ligne.",
  },
  {
    title: 'Pensé pour votre activité',
    desc: "Je pars de votre besoin et de vos façons de travailler, pas d'un thème tout fait.",
  },
  {
    title: 'Rapide et trouvable',
    desc: "Vitesse de chargement et référencement technique sont traités dès le départ, pas ajoutés à la fin.",
  },
  {
    title: 'Un code que l’on peut reprendre',
    desc: "Code structuré et versionné sur Git, pour qu'un autre développeur puisse prendre le relais.",
  },
];

const services = [
  { title: 'Création de sites web', desc: 'Sites vitrines adaptés au mobile, écrits pour être trouvés sur Google.' },
  { title: 'Applications web', desc: 'Outils internes qui remplacent les tableurs et les tâches manuelles : suivi clients, stocks, devis, facturation.' },
  { title: 'Refonte et optimisation', desc: "Votre site est lent ou daté : j'audite l'existant, je corrige ce qui le ralentit et je modernise le reste." },
  { title: 'SEO et performance', desc: 'Audit technique, données structurées, vitesse de chargement et référencement local.' },
  { title: 'Maintenance et évolution', desc: 'Mises à jour de sécurité, corrections et nouvelles fonctionnalités après la mise en ligne.' },
  { title: 'E-commerce', desc: 'Boutique en ligne avec paiement sécurisé, gestion des stocks et suivi des commandes.' },
];

const steps = [
  { title: 'Cadrage', desc: 'On définit ce dont vous avez besoin, ce qui est prioritaire et ce que cela coûte.' },
  { title: 'Conception', desc: 'Choix techniques et maquettes des écrans, validés avec vous avant d’écrire le code.' },
  { title: 'Développement', desc: 'Livraisons par petites étapes : vous testez au fur et à mesure et on corrige tôt.' },
  { title: 'Recette', desc: 'Tests, corrections et validation finale avec vous.' },
  { title: 'Mise en ligne', desc: 'Déploiement, prise en main, puis maintenance si vous en avez besoin.' },
];

const Home = () => {
  return (
    <div className="cyber-home min-h-screen selection-accent">
      <section id="hero" className="cyber-hero section-premium min-h-[calc(100vh-5rem)] flex items-center px-5 sm:px-8 lg:px-12 py-20">
        <div className="cyber-grid" aria-hidden="true" />
        <div className="cyber-orb cyber-orb-one" aria-hidden="true" />
        <div className="cyber-orb cyber-orb-two" aria-hidden="true" />

        <div className="relative z-10 max-w-5xl mx-auto w-full">
          <div className="cyber-status mb-7">
            <span className="cyber-status-dot" />
            Disponible pour nouveaux projets
          </div>

          <h1 className="cyber-title max-w-4xl mb-7">
            Développeur Angular
            <br />
            <span>&amp; Laravel freelance</span>
          </h1>

          <p className="cyber-lead max-w-3xl mb-10">
            Je crée des sites, des boutiques en ligne et des outils de gestion sur mesure dans les Yvelines et à distance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/contact" className="cyber-button cyber-button-primary">
              Parler de votre projet
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <a href="/services" className="cyber-button cyber-button-secondary">
              Voir mes services
            </a>
          </div>

          <div className="cyber-telemetry" aria-label="Informations principales">
            <div><strong>Angular</strong><span>Frontend</span></div>
            <div><strong>Laravel</strong><span>Backend</span></div>
            <div><strong>Yvelines</strong><span>Île-de-France</span></div>
          </div>
        </div>

        <a href="#why" className="cyber-scroll" aria-label="Découvrir la suite">
          <span>Découvrir</span>
          <span className="cyber-scroll-line" />
        </a>
      </section>

      <section id="why" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="why-heading">
        <div className="max-w-6xl mx-auto">
          <div className="cyber-section-heading">
            <span>01 / Méthode</span>
            <h2 id="why-heading">Comment je travaille</h2>
          </div>

          <div className="cyber-principles">
            {principles.map((item, index) => (
              <article key={item.title} className="cyber-principle">
                <span className="cyber-index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="services-heading">
        <div className="max-w-6xl mx-auto">
          <div className="cyber-section-heading">
            <span>02 / Expertise</span>
            <h2 id="services-heading">Services</h2>
          </div>

          <div className="cyber-services">
            {services.map((service, index) => (
              <article key={service.title} className="cyber-service">
                <div className="cyber-service-top"><span>SYS.{String(index + 1).padStart(2, '0')}</span><i aria-hidden="true" /></div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="/services" className="cyber-button cyber-button-secondary">
              Tous les services
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section id="methode" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="methode-heading">
        <div className="max-w-5xl mx-auto">
          <div className="cyber-section-heading">
            <span>03 / Process</span>
            <h2 id="methode-heading">Déroulement d'un projet</h2>
          </div>

          <ol className="cyber-timeline">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="cyber-timeline-number">0{index + 1}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="realisations" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="realisations-heading">
        <div className="cyber-feature-panel max-w-5xl mx-auto">
          <span className="cyber-feature-label">04 / Portfolio</span>
          <h2 id="realisations-heading">Projets personnels</h2>
          <p>Quatre projets publics : trois jeux et un Pokédex. Chacun a une démo en ligne et son code sur GitHub. Ce ne sont pas des missions clients.</p>
          <a href="/projects" className="cyber-button cyber-button-primary">
            Voir les projets
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="about" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="about-heading">
        <div className="cyber-feature-panel max-w-5xl mx-auto">
          <span className="cyber-feature-label">05 / Profil</span>
          <h2 id="about-heading">À propos</h2>
          <p>Développeur web freelance à Mantes-la-Jolie. Je travaille avec Angular, Laravel et TypeScript. Mon parcours est détaillé sur la page dédiée.</p>
          <a href="/about" className="cyber-button cyber-button-secondary">
            Mon parcours
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="cta" className="cyber-section px-5 sm:px-8 lg:px-12 py-24" aria-labelledby="cta-heading">
        <div className="cyber-cta max-w-5xl mx-auto">
          <div>
            <span className="cyber-feature-label">Prêt à démarrer ?</span>
            <h2 id="cta-heading">Un site à créer ou une application à reprendre ?</h2>
            <p>Décrivez-moi votre projet. Le premier échange est gratuit et sans engagement.</p>
          </div>
          <div className="cyber-cta-action">
            <a href="/contact" className="cyber-button cyber-button-primary">
              Me contacter
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </a>
            <span>Réponse sous 24 h · Île-de-France et à distance</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
