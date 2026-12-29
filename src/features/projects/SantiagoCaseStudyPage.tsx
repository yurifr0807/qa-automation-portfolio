import { Link } from "react-router-dom";
import { santiagoCaseStudy } from "../../content/caseStudies/santiago";
import ptCopy from "../../i18n/case-study-santiago-pt.json";
import enCopy from "../../i18n/case-study-santiago-en.json";

type Locale = "pt" | "en";
type Copy = typeof ptCopy;

export function SantiagoCaseStudyPage({ locale }: { locale: Locale }) {
  const copy: Copy = locale === "pt" ? ptCopy : enCopy;
  const labels = copy.labels;

  return (
    <article className="case-study-page section-wrap" aria-labelledby="santiago-case-study-title">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>
      <header className="case-study-header">
        <p className="eyebrow">// case-study / quality engineering</p>
        <p className="case-study-badge">{copy.verifiedScope}</p>
        <h1 id="santiago-case-study-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
      </header>

      <section className="case-study-section" aria-labelledby="santiago-executive-title">
        <p className="section-index">01 /</p>
        <h2 id="santiago-executive-title">{labels.executive}</h2>
        <p>{copy.executive}</p>
        <div className="case-study-indicators" aria-label={labels.evidence}>
          <div>
            <strong>{santiagoCaseStudy.unitTests}</strong>
            <span>{copy.unitTests}</span>
          </div>
          <div>
            <strong>{santiagoCaseStudy.e2eScenarios}</strong>
            <span>{copy.e2eScenarios}</span>
          </div>
          <div>
            <strong>{santiagoCaseStudy.e2eExecutions}</strong>
            <span>{copy.e2eExecutions}</span>
          </div>
          <div>
            <strong>{santiagoCaseStudy.browsers}</strong>
            <span>{copy.browsers}</span>
          </div>
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="santiago-context-title">
          <p className="section-index">02 /</p>
          <h2 id="santiago-context-title">{labels.context}</h2>
          <p>{copy.context}</p>
        </section>
        <section className="case-study-section" aria-labelledby="santiago-architecture-title">
          <p className="section-index">03 /</p>
          <h2 id="santiago-architecture-title">{labels.architecture}</h2>
          <p>{copy.architecture}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="santiago-features-title">
        <p className="section-index">04 /</p>
        <h2 id="santiago-features-title">{labels.features}</h2>
        <div className="case-study-list">
          {copy.features.map((feature) => (
            <div className="case-study-list-item" key={feature.title}>
              <span className="verification-tag verification-confirmed">{feature.status}</span>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="santiago-strategy-title">
        <p className="section-index">05 /</p>
        <h2 id="santiago-strategy-title">{labels.strategy}</h2>
        <p>{copy.strategy}</p>
        <div className="case-study-table-wrap" tabIndex={0}>
          <table className="case-study-table">
            <caption className="sr-only">{labels.coverageMatrix}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.area}</th>
                <th scope="col">{labels.coverage}</th>
                <th scope="col">{labels.status}</th>
              </tr>
            </thead>
            <tbody>
              {copy.matrix.map((row) => (
                <tr key={row.area}>
                  <td>{row.area}</td>
                  <td>{row.coverage}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="santiago-rules-title">
          <p className="section-index">06 /</p>
          <h2 id="santiago-rules-title">{labels.rules}</h2>
          <p>{copy.rules}</p>
        </section>
        <section className="case-study-section" aria-labelledby="santiago-responsive-title">
          <p className="section-index">07 /</p>
          <h2 id="santiago-responsive-title">{labels.responsive}</h2>
          <p>{copy.responsive}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="santiago-timeline-title">
        <p className="section-index">08 /</p>
        <h2 id="santiago-timeline-title">{labels.timeline}</h2>
        <ol className="case-study-timeline">
          {copy.timeline.map((item) => (
            <li key={item.title}>
              <span className="timeline-marker" aria-hidden="true" />
              <div>
                <span className="verification-tag">{item.status}</span>
                <p>
                  <strong>{item.title}</strong> — {item.text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <div className="case-study-highlight-grid">
        <section className="case-study-highlight" aria-labelledby="santiago-evidence-title">
          <p className="section-index">09 /</p>
          <h2 id="santiago-evidence-title">{labels.evidence}</h2>
          <p>{copy.evidence}</p>
        </section>
        <section className="case-study-highlight" aria-labelledby="santiago-limitations-title">
          <p className="section-index">10 /</p>
          <h2 id="santiago-limitations-title">{labels.limitations}</h2>
          <p>{copy.limitations}</p>
        </section>
      </div>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="santiago-lessons-title">
          <p className="section-index">11 /</p>
          <h2 id="santiago-lessons-title">{labels.lessons}</h2>
          <p>{copy.lessons}</p>
        </section>
        <section className="case-study-section" aria-labelledby="santiago-privacy-title">
          <p className="section-index">12 /</p>
          <h2 id="santiago-privacy-title">{labels.privacy}</h2>
          <p>{copy.privacy}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="santiago-source-title">
        <p className="section-index">13 /</p>
        <h2 id="santiago-source-title">{labels.source}</h2>
        <p>
          {copy.source} {santiagoCaseStudy.reviewedDate}; {copy.historicalEvidence}{" "}
          {santiagoCaseStudy.evidenceDate}; {copy.version} {santiagoCaseStudy.version};{" "}
          {copy.commit} {santiagoCaseStudy.commit}; {copy.notRerun}
        </p>
      </section>
    </article>
  );
}
