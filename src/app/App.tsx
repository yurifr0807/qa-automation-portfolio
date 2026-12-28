import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import pt from "../i18n/pt.json";
import en from "../i18n/en.json";
import { getProject, projects } from "../content/projects";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectPage } from "../features/projects/ProjectPage";
import "../styles/global.css";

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
  const isNotFound = !isHome && !project;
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
    document.title =
      locale === "pt"
        ? "Yuri Ribeiro — QA Automation Engineer"
        : "Yuri Ribeiro — QA Automation Engineer";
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
  }, [locale]);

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

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {locale === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>
      <header className="site-header">
        <Link className="brand" to={`/${locale}/`} aria-label="YR., Yuri Ribeiro, home">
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
        ) : project ? (
          <ProjectPage project={project} copy={copy.projects} locale={locale} />
        ) : (
          <>
            <section id="home" className="hero section-wrap">
              <p className="eyebrow">{copy.hero.eyebrow}</p>
              <h1>{copy.hero.title}</h1>
              <p className="hero-copy">{copy.hero.text}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">
                  {copy.hero.cta}
                </a>
                <a className="button button-secondary" href="#projects">
                  {copy.hero.secondary} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="hero-note">
                <span>01</span>{" "}
                {locale === "pt" ? "portfólio em construção" : "portfolio in progress"}
              </div>
            </section>
            <div className="section-grid section-wrap">
              <section id="about" className="content-section">
                <p className="section-index">01 /</p>
                <h2>{copy.sections.about}</h2>
                <p>{copy.sections.aboutText}</p>
              </section>
              <section id="experience" className="content-section">
                <p className="section-index">02 /</p>
                <h2>{copy.sections.experience}</h2>
                <p>{copy.sections.experienceText}</p>
                <div className="professional-card">
                  <span className="badge">
                    {locale === "pt" ? "em validação" : "under validation"}
                  </span>
                  <p>{copy.sections.experiencePending}</p>
                </div>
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
                <ul className="skill-list" aria-label={copy.sections.skills}>
                  {copy.sections.skillsList.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </section>
              <section id="contact" className="content-section">
                <p className="section-index">05 /</p>
                <h2>{copy.sections.contact}</h2>
                <p>{copy.sections.contactText}</p>
                <div className="professional-grid">
                  <div className="professional-card">
                    <h3>{copy.sections.contact}</h3>
                    <p>{copy.sections.contactPending}</p>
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
