import { Link } from "react-router-dom";
import { webkitCaseStudy } from "../../content/caseStudies/webkit";
import ptCopy from "../../i18n/case-study-webkit-pt.json";
import enCopy from "../../i18n/case-study-webkit-en.json";

type Locale = "pt" | "en";

export type CaseStudyCopy = {
  title: string;
  summary: string;
  realCase: string;
  back: string;
  labels: {
    executive: string;
    context: string;
    problem: string;
    confirmed: string;
    hypothesis: string;
    limitation: string;
    matrix: string;
    timeline: string;
    hypotheses: string;
    attempts: string;
    rootCause: string;
    solution: string;
    validation: string;
    lessons: string;
    prevention: string;
    references: string;
    code: string;
  };
  executiveSummary: string;
  context: string;
  problem: string;
  rootCause: string;
  solution: string;
  validation: string;
  lessons: string;
  prevention: string;
  matrix: Record<string, { environment: string; browser: string; result: string; scope: string }>;
  timeline: Record<string, string>;
  hypotheses: Record<string, { title: string; result: string }>;
  attempts: Record<string, { title: string; result: string }>;
  snippets: Record<string, string>;
  references: Record<string, { title: string; note: string }>;
};

export function WebkitCaseStudyPage({ locale }: { locale: Locale }) {
  const copy: CaseStudyCopy = locale === "pt" ? ptCopy : enCopy;
  const verificationLabel = (verification: "confirmed" | "hypothesis" | "limitation") =>
    copy.labels[verification];

  return (
    <article className="case-study-page section-wrap" aria-labelledby="case-study-title">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>

      <header className="case-study-header">
        <p className="eyebrow">// case-study / real investigation</p>
        <p className="case-study-badge">{copy.realCase}</p>
        <h1 id="case-study-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
      </header>

      <section className="case-study-section" aria-labelledby="executive-summary-title">
        <p className="section-index">01 /</p>
        <h2 id="executive-summary-title">{copy.labels.executive}</h2>
        <p>{copy.executiveSummary}</p>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="context-title">
          <p className="section-index">02 /</p>
          <h2 id="context-title">{copy.labels.context}</h2>
          <p>{copy.context}</p>
        </section>
        <section className="case-study-section" aria-labelledby="problem-title">
          <p className="section-index">03 /</p>
          <h2 id="problem-title">{copy.labels.problem}</h2>
          <p>{copy.problem}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="matrix-title">
        <p className="section-index">04 /</p>
        <h2 id="matrix-title">{copy.labels.matrix}</h2>
        <div className="case-study-table-wrap">
          <table className="case-study-table">
            <thead>
              <tr>
                <th scope="col">{locale === "pt" ? "Ambiente" : "Environment"}</th>
                <th scope="col">{locale === "pt" ? "Navegador / versão" : "Browser / version"}</th>
                <th scope="col">{locale === "pt" ? "Resultado" : "Result"}</th>
                <th scope="col">{locale === "pt" ? "Escopo" : "Scope"}</th>
              </tr>
            </thead>
            <tbody>
              {webkitCaseStudy.matrix.map((row) => (
                <tr key={row.key}>
                  <td>{copy.matrix[row.key].environment}</td>
                  <td>{copy.matrix[row.key].browser}</td>
                  <td>{copy.matrix[row.key].result}</td>
                  <td>{copy.matrix[row.key].scope}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="timeline-title">
        <p className="section-index">05 /</p>
        <h2 id="timeline-title">{copy.labels.timeline}</h2>
        <ol className="case-study-timeline">
          {webkitCaseStudy.timeline.map((item) => (
            <li key={item.key}>
              <span className="timeline-marker" aria-hidden="true" />
              <div>
                <span className="verification-tag">{verificationLabel(item.verification)}</span>
                <p>{copy.timeline[item.key]}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="hypotheses-title">
          <p className="section-index">06 /</p>
          <h2 id="hypotheses-title">{copy.labels.hypotheses}</h2>
          <div className="case-study-list">
            {webkitCaseStudy.hypotheses.map((item) => (
              <div className="case-study-list-item" key={item.key}>
                <span className={`verification-tag verification-${item.verification}`}>
                  {verificationLabel(item.verification)}
                </span>
                <h3>{copy.hypotheses[item.key].title}</h3>
                <p>{copy.hypotheses[item.key].result}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="case-study-section" aria-labelledby="attempts-title">
          <p className="section-index">07 /</p>
          <h2 id="attempts-title">{copy.labels.attempts}</h2>
          <div className="case-study-list">
            {webkitCaseStudy.attempts.map((item) => (
              <div className="case-study-list-item" key={item.key}>
                <span className={`verification-tag verification-${item.verification}`}>
                  {verificationLabel(item.verification)}
                </span>
                <h3>{copy.attempts[item.key].title}</h3>
                <p>{copy.attempts[item.key].result}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="case-study-highlight-grid">
        <section className="case-study-highlight" aria-labelledby="root-cause-title">
          <p className="section-index">08 /</p>
          <h2 id="root-cause-title">{copy.labels.rootCause}</h2>
          <p>{copy.rootCause}</p>
        </section>
        <section className="case-study-highlight" aria-labelledby="solution-title">
          <p className="section-index">09 /</p>
          <h2 id="solution-title">{copy.labels.solution}</h2>
          <p>{copy.solution}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="validation-title">
        <p className="section-index">10 /</p>
        <h2 id="validation-title">{copy.labels.validation}</h2>
        <p>{copy.validation}</p>
        <div className="case-study-indicators" aria-label={copy.labels.validation}>
          <div>
            <strong>24/24</strong>
            <span>
              {locale === "pt" ? "execuções locais posteriores" : "later local executions"}
            </span>
          </div>
          <div>
            <strong>5×</strong>
            <span>
              {locale === "pt"
                ? "repetições assistidas em Debian 13"
                : "AI-assisted repetitions on Debian 13"}
            </span>
          </div>
          <div>
            <strong>8</strong>
            <span>
              {locale === "pt"
                ? "cenários WebKit na investigação assistida"
                : "WebKit scenarios in assisted investigation"}
            </span>
          </div>
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="code-title">
        <p className="section-index">11 /</p>
        <h2 id="code-title">{copy.labels.code}</h2>
        <div className="case-study-code-grid">
          {webkitCaseStudy.snippets.map((snippet) => (
            <figure className="code-block" key={snippet.key}>
              <figcaption className="code-header">{copy.snippets[snippet.key]}</figcaption>
              <pre>
                <code>{snippet.code}</code>
              </pre>
            </figure>
          ))}
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="lessons-title">
          <p className="section-index">12 /</p>
          <h2 id="lessons-title">{copy.labels.lessons}</h2>
          <p>{copy.lessons}</p>
        </section>
        <section className="case-study-section" aria-labelledby="prevention-title">
          <p className="section-index">13 /</p>
          <h2 id="prevention-title">{copy.labels.prevention}</h2>
          <p>{copy.prevention}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="references-title">
        <p className="section-index">14 /</p>
        <h2 id="references-title">{copy.labels.references}</h2>
        <ul className="case-study-references">
          {webkitCaseStudy.references.map((reference) => (
            <li key={reference.key}>
              <a href={reference.url} target="_blank" rel="noreferrer">
                {copy.references[reference.key].title}
              </a>
              <span>{copy.references[reference.key].note}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
