import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import pt from "../i18n/pt.json";
import en from "../i18n/en.json";
import { getProject, projects } from "../content/projects";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectPage } from "../features/projects/ProjectPage";
import { profile } from "../content/profile";
import { ContactLinks } from "../components/ContactLinks";
import { ProfessionalTimeline } from "../components/ProfessionalTimeline";
import "../styles/global.css";

const WebkitCaseStudyPage = lazy(() =>
  import("../features/projects/WebkitCaseStudyPage").then((module) => ({
    default: module.WebkitCaseStudyPage,
  })),
);
const PerformanceCaseStudyPage = lazy(() =>
  import("../features/projects/PerformanceCaseStudyPage").then((module) => ({
    default: module.PerformanceCaseStudyPage,
  })),
);
const SantiagoCaseStudyPage = lazy(() =>
  import("../features/projects/SantiagoCaseStudyPage").then((module) => ({
    default: module.SantiagoCaseStudyPage,
  })),
);
const BigDataQualityCaseStudyPage = lazy(() =>
  import("../features/projects/BigDataQualityCaseStudyPage").then((module) => ({
    default: module.BigDataQualityCaseStudyPage,
  })),
);
const OlistApiCaseStudyPage = lazy(() =>
  import("../features/projects/OlistApiCaseStudyPage").then((module) => ({
    default: module.OlistApiCaseStudyPage,
  })),
);
const QualityDashboardPage = lazy(() =>
  import("../features/quality/QualityDashboardPage").then((module) => ({
    default: module.QualityDashboardPage,
  })),
);

type Locale = "pt" | "en";
type Copy = typeof pt;
const copies: Record<Locale, Copy> = { pt, en };
const sections = ["about", "experience", "projects", "skills", "contact"] as const;

function localeFromPath(pathname: string): Locale {
  return pathname.startsWith("/en") ? "en" : "pt";
}

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const locale = localeFromPath(location.pathname);
  const copy = copies[locale];
  const projectMatch = location.pathname.match(/^\/(pt|en)\/projects\/([^/]+)\/?$/);
  const candidateProject = projectMatch ? getProject(projectMatch[2]) : undefined;
  const project =
    import.meta.env.PROD && candidateProject?.status === "pending" ? undefined : candidateProject;
  const visibleProjects = import.meta.env.PROD
    ? projects.filter((item) => item.status !== "pending")
    : projects;
  const isHome = /^\/(pt|en)\/?$/.test(location.pathname);
  const isQuality = /^\/(pt|en)\/quality\/?$/.test(location.pathname);
  const isNotFound = !isHome && !project && !isQuality;
  const basePath = import.meta.env.BASE_URL;
  const [theme, setTheme] = useState<"dark" | "light">(
    () => (document.documentElement.dataset.theme as "dark" | "light") || "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (location.pathname === "/" || location.pathname === "") navigate("/pt/", { replace: true });
  }, [location.pathname, navigate]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.title = `${profile.name} — ${copy.hero.role}`;
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
    const description =
      locale === "pt"
        ? "Portfólio técnico de QA Automation com estudos de caso, testes e decisões verificáveis."
        : "Technical QA Automation portfolio with case studies, testing, and verifiable decisions.";
    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = document.title;
    const ogDescription = document.querySelector<HTMLMetaElement>(
      'meta[property="og:description"]',
    );
    if (ogDescription) ogDescription.content = description;
  }, [copy.hero.role, locale]);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const switchLocale = locale === "pt" ? "en" : "pt";
  const localePath =
    location.pathname.replace(/^\/(pt|en)/, `/${switchLocale}`) || `/${switchLocale}/`;
  const closeMenu = () => setMenuOpen(false);
  const skillGroups = copy.sections.skillGroups as Record<string, string>;
  const groupedSkills = Object.entries(skillGroups)
    .filter(([key]) => !key.endsWith("Items"))
    .map(([key, title]) => [title, skillGroups[`${key}Items`]] as [string, string]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {locale === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>
      <header className="site-header">
        <Link className="brand" to={`/${locale}/`} aria-label={`YR., ${profile.name}, home`}>
          YR<span>.</span>
        </Link>
        <button
          ref={menuButtonRef}
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? copy.header.close : copy.header.menu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span aria-hidden="true">{menuOpen ? "×" : "☰"}</span>
        </button>
        <nav
          id="primary-navigation"
          className={menuOpen ? "primary-nav is-open" : "primary-nav"}
          aria-label="Primary navigation"
        >
          {sections.map((section) => (
            <a key={section} href={`${basePath}${locale}/#${section}`} onClick={closeMenu}>
              {copy.nav[section]}
            </a>
          ))}
          <Link className="quality-nav-link" to={`/${locale}/quality/`} onClick={closeMenu}>
            {locale === "pt" ? "Qualidade" : "Quality"}
          </Link>
        </nav>
        <div className="header-actions">
          <Link
            className="language-switch"
            to={localePath}
            onClick={closeMenu}
            aria-label={`${switchLocale.toUpperCase()} — ${copy.header.language}`}
          >
            {switchLocale.toUpperCase()}
          </Link>
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={copy.header.theme}
          >
            {theme === "dark" ? "☼" : "☾"}
          </button>
        </div>
      </header>

      <main id="main-content">
        {isNotFound ? (
          <section className="project-page section-wrap" aria-labelledby="not-found-title">
            <p className="eyebrow">// 404</p>
            <h1 id="not-found-title">{copy.projects.notFoundTitle}</h1>
            <p className="hero-copy">{copy.projects.notFoundText}</p>
            <Link className="button button-primary" to={`/${locale}/`}>
              {copy.projects.back}
            </Link>
          </section>
        ) : isQuality ? (
          <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
            <QualityDashboardPage locale={locale} />
          </Suspense>
        ) : project ? (
          project.kind === "webkit-case-study" ? (
            <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
              <WebkitCaseStudyPage locale={locale} />
            </Suspense>
          ) : project.kind === "performance-case-study" ? (
            <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
              <PerformanceCaseStudyPage locale={locale} />
            </Suspense>
          ) : project.kind === "santiago-case-study" ? (
            <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
              <SantiagoCaseStudyPage locale={locale} />
            </Suspense>
          ) : project.kind === "big-data-quality-case-study" ? (
            <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
              <BigDataQualityCaseStudyPage locale={locale} />
            </Suspense>
          ) : project.kind === "olist-api-case-study" ? (
            <Suspense fallback={<section className="project-page section-wrap" aria-busy="true" />}>
              <OlistApiCaseStudyPage locale={locale} />
            </Suspense>
          ) : (
            <ProjectPage project={project} copy={copy.projects} locale={locale} />
          )
        ) : (
          <>
            <section id="home" className="hero section-wrap">
              <div className="hero-content">
                <p className="eyebrow">{copy.hero.eyebrow}</p>
                <h1>{copy.hero.title}</h1>
                <p className="hero-role">{copy.hero.role}</p>
                <p className="hero-copy">{copy.hero.text}</p>
                <p className="hero-location">⌖ {copy.hero.location}</p>
                <p className="hero-objective">{copy.hero.objective}</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#projects">
                    {copy.hero.cta}
                  </a>
                  <a className="button button-secondary" href="#about">
                    {copy.hero.secondary}
                  </a>
                </div>
                <ContactLinks links={profile.links} />
              </div>
              <div className="profile-photo-frame">
                <img
                  className="profile-photo"
                  src={`${basePath}images/profile.webp`}
                  alt={copy.hero.photoAlt}
                  width="896"
                  height="1120"
                  decoding="async"
                  fetchPriority="high"
                />
              </div>
            </section>
            <div className="section-grid section-wrap">
              <section id="about" className="content-section">
                <p className="section-index">01 /</p>
                <h2>{copy.sections.about}</h2>
                <p>{copy.sections.aboutText}</p>
                <p>{copy.sections.aboutTextSecondary}</p>
              </section>
              <section id="experience" className="content-section">
                <p className="section-index">02 /</p>
                <h2>{copy.sections.experience}</h2>
                <p>{copy.sections.experienceText}</p>
                <ProfessionalTimeline
                  entries={profile.timeline}
                  pendingLabel={copy.sections.timelinePending}
                />
              </section>
              <section id="projects" className="content-section featured-section">
                <p className="section-index">03 /</p>
                <h2>{copy.sections.projects}</h2>
                <p>{copy.sections.projectsText}</p>
                <div className="project-card-grid">
                  {visibleProjects.map((item) => (
                    <ProjectCard
                      key={item.slug}
                      project={item}
                      copy={copy.projects}
                      locale={locale}
                    />
                  ))}
                </div>
              </section>
              <section id="skills" className="content-section">
                <p className="section-index">04 /</p>
                <h2>{copy.sections.skills}</h2>
                <p>{copy.sections.skillsText}</p>
                <div className="skill-groups" aria-label={copy.sections.skills}>
                  {groupedSkills.map(([title, items]) => (
                    <div className="skill-group" key={title}>
                      <h3>{title}</h3>
                      <p>{items}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section id="contact" className="content-section">
                <p className="section-index">05 /</p>
                <h2>{copy.sections.contact}</h2>
                <p>{copy.sections.contactText}</p>
                <div className="professional-grid">
                  <div className="professional-card">
                    <h3>{copy.sections.contactLinksLabel}</h3>
                    <ContactLinks links={profile.links} />
                  </div>
                  <div className="professional-card">
                    <h3>{copy.sections.resumeTitle}</h3>
                    <p>{copy.sections.resumePending}</p>
                    <span className="private-note">{copy.sections.resumeUnavailable}</span>
                  </div>
                </div>
              </section>
            </div>
          </>
        )}
      </main>
      <footer className="site-footer section-wrap">
        <span>© {new Date().getFullYear()} Yuri Ribeiro</span>
        <span>{copy.footer}</span>
      </footer>
    </div>
  );
}
