import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Database,
  Layers3,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
  Mail,
  MapPin,
  Network,
  Menu,
  X,
} from "lucide-react";

// ======================================================
// TYPES
// ======================================================

interface Skill {
  icon: LucideIcon;
  title: string;
  items: string[];
}

interface Project {
  n: string;
  name: string;
  cat: string;
  desc: string;
  stack: string[];
  note: string;
}

interface NavItem {
  label: string;
  href: string;
}

// ======================================================
// DONNÉES : COMPÉTENCES
// ======================================================

const skills: Skill[] = [
  {
    icon: Server,
    title: "Backend Engineering",
    items: [
      "Node.js & Express.js",
      "TypeScript / JavaScript",
      "Python & FastAPI",
      "PHP & Laravel",
      "API REST sécurisées",
      "Authentification JWT",
    ],
  },
  {
    icon: Code2,
    title: "Frontend & Mobile",
    items: [
      "React",
      "React Native",
      "Angular",
      "Interfaces responsives",
      "Intégration API",
    ],
  },
  {
    icon: Database,
    title: "Bases de données",
    items: [
      "PostgreSQL",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "Prisma & Sequelize",
      "Modélisation Merise / UML",
    ],
  },
  {
    icon: Workflow,
    title: "DevOps & déploiement",
    items: [
      "Docker & Docker Compose",
      "Git & GitHub",
      "GitHub Actions / CI-CD",
      "Linux au quotidien",
      "Déploiement sur serveurs Linux",
      "Cloud : apprentissage en cours",
    ],
  },
  {
    icon: Layers3,
    title: "Architecture logicielle",
    items: [
      "Clean Architecture",
      "MVC",
      "Microservices",
      "Principes SOLID",
      "Conception et modélisation",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Sécurité & intégration",
    items: [
      "Sécurisation des API",
      "JWT",
      "Chiffrement PGP",
      "Intégration de systèmes",
      "Tests avec Postman",
    ],
  },
];

// ======================================================
// DONNÉES : PROJETS
// ======================================================

const projects: Project[] = [
  {
    n: "01",
    name: "ICCash",
    cat: "APPLICATION MÉTIER · FINANCE",
    desc: "Solution de gestion de trésorerie : opérations de caisse, validations, gestion des accès et préparation des écritures comptables.",
    stack: ["Node.js", "TypeScript", "Prisma", "SQL Server", "React"],
    note: "Projet développé dans le contexte d’ICS. Présentation publique à adapter selon les éléments autorisés à partager.",
  },
  {
    n: "02",
    name: "Transfert sécurisé de fichiers",
    cat: "SÉCURITÉ · APPLICATION WEB",
    desc: "Application web de transfert de fichiers avec chiffrement PGP pour sécuriser les échanges entre ICS et ses clients.",
    stack: ["Backend", "PGP", "Sécurité", "Web"],
    note: "Expérience professionnelle chez Ivoire Cartes Systèmes.",
  },
  {
    n: "03",
    name: "GIMorchestrator",
    cat: "BACKEND · ORCHESTRATION",
    desc: "Projet backend orienté gestion et orchestration des opérations marchandes.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    note: "Projet à documenter avec les fonctionnalités que tu souhaites rendre publiques.",
  },
  {
    n: "04",
    name: "Afya",
    cat: "API REST · SANTÉ",
    desc: "Conception et mise en place d’une API REST dans le cadre d’un projet réalisé chez KALE TECH.",
    stack: ["API REST", "Backend"],
    note: "Expérience de développement backend et de coordination d’équipe, janvier à mars 2024.",
  },
];

// ======================================================
// NAVIGATION
// ======================================================

const navItems: NavItem[] = [
  { label: "À propos", href: "#about" },
  { label: "Compétences", href: "#skills" },
  { label: "Projets", href: "#projects" },
  { label: "Parcours", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

// ======================================================
// COMPOSANT PRINCIPAL
// ======================================================

export default function App() {
  const [open, setOpen] = useState<boolean>(false);

  const toggleMenu = (): void => setOpen((p) => !p);
  const closeMenu = (): void => setOpen(false);

  return (
    <main>
      {/* HEADER */}
      <header className="header">
       <a className="brand" href="#top" aria-label="Accueil - Mamadou Yéo">
  <img src="/logo-my.png" alt="Logo MY - Mamadou Yéo" />
</a>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
          onClick={toggleMenu}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={open ? "nav nav-open" : "nav"}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Discutons <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero wrap" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <i /> DISPONIBLE POUR DE NOUVELLES OPPORTUNITÉS
          </div>

          <p className="kicker">
            YEO KONNAH MAMADOU <span>— ABIDJAN, CÔTE D’IVOIRE</span>
          </p>

          <h1>
            Je construis des
            <br />
            <em>solutions</em> numériques
            <br />
            qui ont du sens<span className="orange">.</span>
          </h1>

          <p className="hero-text">
            Développeur Full Stack JavaScript / TypeScript, spécialisé en
            backend, architecture logicielle et DevOps. Je transforme les
            besoins métiers en applications fiables, sécurisées et évolutives.
          </p>

          <div className="actions">
            <a className="btn orange-btn" href="#projects">
              Découvrir mes projets <ArrowUpRight size={17} />
            </a>
            <a className="btn outline-btn" href="#contact">
              Me contacter
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <Code2 size={15} /> Backend & Full Stack
            </span>
            <span>
              <Terminal size={15} /> DevOps & Linux
            </span>
          </div>
        </div>

        <div className="hero-art">
          <div className="grid-bg" />

          <div className="code-card">
            <div className="dots">
              <i />
              <i />
              <i />
            </div>
            <p>
              <b>const</b> developer = {"{"}
            </p>
            <p>
              name: <strong>'Mamadou Yéo'</strong>,
            </p>
            <p>
              focus: <strong>'Backend'</strong>,
            </p>
            <p>
              devops: <strong>true</strong>,
            </p>
            <p>
              passion: <strong>'Build'</strong>
            </p>
            <p>{"}"}</p>
            <div className="code-line" />
          </div>

          <div className="orbit one" />
          <div className="orbit two" />

          <div className="stamp">
            BUILD
            <br />
            <span>·</span>
            <br />
            WITH
            <br />
            PURPOSE
          </div>

          <div className="art-caption">ENGINEERING / 2026</div>
        </div>

        <a className="scroll" href="#about">
          <ArrowDown size={15} /> DÉFILER POUR EXPLORER
        </a>
      </section>

      {/* BANDEAU */}
      <div className="ticker">
        <div>
          BACKEND ENGINEERING <b>✳</b> FULL STACK DEVELOPMENT <b>✳</b>
          DEVOPS & CI/CD <b>✳</b> SOFTWARE ARCHITECTURE <b>✳</b>
          BACKEND ENGINEERING <b>✳</b>
        </div>
      </div>

      {/* À PROPOS */}
      <section className="wrap section about" id="about">
        <div className="label">01 / À PROPOS</div>

        <div className="about-content">
          <h2>
            Du besoin métier
            <br />
            à la <em>solution technique.</em>
          </h2>

          <div className="about-text">
            <p className="lead">
              Je suis développeur Full Stack JavaScript / TypeScript, avec une
              forte orientation backend et une pratique concrète des
              environnements DevOps.
            </p>
            <p>
              J’interviens sur différentes étapes du cycle de vie logiciel :
              compréhension du besoin, conception d’architecture, développement
              d’API et d’interfaces, sécurisation, conteneurisation et
              déploiement.
            </p>
            <p>
              J’accorde une attention particulière à la qualité du code, à la
              maintenabilité et à la fiabilité des solutions livrées.
            </p>

            <div className="facts">
              <div>
                <strong>2022</strong>
                <span>
                  Licence professionnelle
                  <br />
                  Génie Logiciel · ETIC
                </span>
              </div>
              <div>
                <strong>Abidjan</strong>
                <span>
                  Basé en Côte d’Ivoire
                  <br />
                  Disponible à distance
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPÉTENCES */}
      <section className="light section" id="skills">
        <div className="wrap">
          <div className="label">02 / EXPERTISE</div>

          <div className="heading">
            <h2>
              Mes compétences
              <br />
              <em>techniques.</em>
            </h2>
            <p>
              Une boîte à outils polyvalente pour concevoir, développer,
              sécuriser et livrer des produits numériques.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map(({ icon: Icon, title, items }, index) => (
              <article className="skill-card" key={title}>
                <div className="skill-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={23} />
                </div>
                <h3>{title}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="skill-note">
            Cloud computing : compétences en cours de développement.
          </p>
        </div>
      </section>

      {/* PROJETS */}
      <section className="wrap section" id="projects">
        <div className="label">03 / SÉLECTION DE PROJETS</div>

        <div className="heading">
          <h2>
            Du code, des idées,
            <br />
            <em>des réalisations.</em>
          </h2>
          <p>
            Quelques expériences et projets qui illustrent mon approche de
            l’ingénierie logicielle.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.n}>
              <div className="project-n">{project.n}</div>

              <div>
                <div className="cat">{project.cat}</div>
                <h3>{project.name}</h3>
                <p>{project.desc}</p>

                <div className="tags">
                  {project.stack.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <small>{project.note}</small>
              </div>

              <a
                className="project-link"
                href="#contact"
                aria-label={`Discuter du projet ${project.name}`}
              >
                <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EXPÉRIENCE */}
      <section className="light section" id="experience">
        <div className="wrap">
          <div className="label">04 / PARCOURS</div>

          <div className="heading">
            <h2>
              Expérience &
              <br />
              <em>formation.</em>
            </h2>
            <p>
              Des expériences professionnelles qui nourrissent ma pratique du
              développement et du travail en équipe.
            </p>
          </div>

          <div className="timeline">
            <article>
              <span>OCT. 2024 — AUJOURD’HUI</span>
              <div>
                <h3>
                  Développeur Full Stack{" "}
                  <b>· Ivoire Cartes Systèmes (ICS)</b>
                </h3>
                <p>
                  Développement d’une application web de transfert sécurisé de
                  fichiers avec chiffrement PGP, conception et déploiement de
                  services backend, intégration et sécurisation d’applications
                  métiers.
                </p>
              </div>
            </article>

            <article>
              <span>JAN. — MARS 2024</span>
              <div>
                <h3>
                  Développeur Backend & Chef d’équipe <b>· KALE TECH</b>
                </h3>
                <p>
                  Conception et mise en place d’une API REST pour le projet
                  Afya, gestion d’équipe et coordination des tâches.
                </p>
              </div>
            </article>

            <article>
              <span>OCT. — DÉC. 2023</span>
              <div>
                <h3>
                  Formation avancée Laravel <b>· KALE TECH</b>
                </h3>
                <p>
                  Développement d’applications avec Laravel et Eloquent ORM,
                  gestion de bases de données relationnelles.
                </p>
              </div>
            </article>

            <article>
              <span>MARS — MAI 2023</span>
              <div>
                <h3>
                  Formateur Pack Office <b>· GI-Immobilier</b>
                </h3>
                <p>
                  Formation du personnel à l’utilisation des outils
                  bureautiques.
                </p>
              </div>
            </article>
          </div>

          <div className="education">
            <div className="label">FORMATION</div>
            <p>
              <b>2022</b> — Licence professionnelle en Génie Logiciel, ETIC
            </p>
            <p>
              <b>2021</b> — BTS Informatique Développeur d’Application, ETIC
            </p>
            <p>
              <b>2019–2020</b> — Diplôme de Technicien Supérieur, ETIC
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="wrap section" id="services">
        <div className="label">05 / SERVICES</div>

        <div className="heading">
          <h2>
            Comment puis-je
            <br />
            <em>vous aider ?</em>
          </h2>
          <p>
            Un accompagnement technique adapté à vos objectifs, de la première
            idée à la mise en production.
          </p>
        </div>

        <div className="service-grid">
          {[
            "Développement backend & API",
            "Applications web Full Stack",
            "Architecture & bases de données",
            "Docker, CI/CD & déploiement",
            "Sécurisation et intégration",
            "Maintenance & évolution",
          ].map((service, index) => (
            <div className="service" key={service}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service}</h3>
              <ArrowUpRight size={19} />
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
  <div className="wrap">
    <div className="label">06 / CONTACT</div>

    <p className="contact-kicker">UN PROJET EN TÊTE ?</p>

    <h2>
      Construisons quelque
      <br />
      chose de <em>solide.</em>
    </h2>

    <p className="contact-copy">
      Vous avez un projet, un besoin technique ou une opportunité
      professionnelle ? Échangeons.
    </p>

    <a className="btn dark-btn" href="mailto:mamadouyeo30@gmail.com">
      Parlons de votre projet <ArrowUpRight size={17} />
    </a>

    <div className="contact-details">
      <a href="mailto:mamadouyeo30@gmail.com">
        <Mail size={17} /> mamadouyeo30@gmail.com
      </a>

      <a
        href="https://github.com/mamadouyeo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Code2 size={17} /> GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/konnah-mamadou-yeo-4a8930237/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Network size={17} /> LinkedIn
      </a>

      <span>
        <MapPin size={17} /> Abidjan, Côte d’Ivoire
      </span>
    </div>
  </div>
</section>

      {/* FOOTER */}
      <footer className="footer">
        <a className="brand" href="#top">
          MY<span>.</span>
        </a>
        <span>
          © {new Date().getFullYear()} YEO KONNAH MAMADOU — Conçu avec
          intention.
        </span>
        <a href="#top">Retour en haut ↑</a>
      </footer>
    </main>
  );
}