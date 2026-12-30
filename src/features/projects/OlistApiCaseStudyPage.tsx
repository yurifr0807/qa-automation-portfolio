import { Link } from "react-router-dom";
import { olistApiCaseStudy } from "../../content/caseStudies/olistApi";
import ptCopy from "../../i18n/case-study-olist-api-pt.json";
import enCopy from "../../i18n/case-study-olist-api-en.json";

type Locale = "pt" | "en";
type Copy = typeof ptCopy;

export function OlistApiCaseStudyPage({ locale }: { locale: Locale }) {
  const copy: Copy = locale === "pt" ? ptCopy : enCopy;
  const labels = copy.labels;

  return (
    <article className="case-study-page section-wrap" aria-labelledby="olist-api-title">
      <Link className="back-link" to={`/${locale}/#projects`}>
        ← {copy.back}
      </Link>
      <header className="case-study-header">
        <p className="eyebrow">// case-study / API quality analysis</p>
        <p className="case-study-badge">{copy.badge}</p>
        <h1 id="olist-api-title">{copy.title}</h1>
        <p className="hero-copy">{copy.summary}</p>
      </header>

      <section className="case-study-section" aria-labelledby="olist-executive-title">
        <p className="section-index">01 /</p>
        <h2 id="olist-executive-title">{labels.executive}</h2>
        <p>{copy.executive}</p>
        <div className="case-study-indicators" aria-label={labels.evidence}>
          <div>
            <strong>{olistApiCaseStudy.version}</strong>
            <span>{labels.version}</span>
          </div>
          <div>
            <strong>{olistApiCaseStudy.commit}</strong>
            <span>{labels.commit}</span>
          </div>
          <div>
            <strong>{olistApiCaseStudy.automatedTests}</strong>
            <span>{labels.tests}</span>
          </div>
        </div>
        <p className="private-note">{copy.notProduction}</p>
      </section>

      <section className="case-study-section" aria-labelledby="olist-validation-title">
        <p className="section-index">02 /</p>
        <h2 id="olist-validation-title">{labels.validation}</h2>
        <div className="case-study-columns">
          <div>
            <h3>{labels.originalState}</h3>
            <p>{olistApiCaseStudy.originalState}</p>
            <h3>{labels.compilationDefect}</h3>
            <p>{olistApiCaseStudy.compilationDefect}</p>
          </div>
          <div>
            <h3>{labels.experimentalFix}</h3>
            <p>{olistApiCaseStudy.experimentalFix}</p>
            <p>{olistApiCaseStudy.validationEnvironment}</p>
            <p>{olistApiCaseStudy.validationTests}</p>
            <p className="verification-tag verification-confirmed">
              {olistApiCaseStudy.validationResult}
            </p>
          </div>
        </div>
        <p className="private-note">{olistApiCaseStudy.restScope}</p>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="olist-context-title">
          <p className="section-index">02 /</p>
          <h2 id="olist-context-title">{labels.context}</h2>
          <p>{copy.context}</p>
        </section>
        <section className="case-study-section" aria-labelledby="olist-architecture-title">
          <p className="section-index">03 /</p>
          <h2 id="olist-architecture-title">{labels.architecture}</h2>
          <ul className="case-study-list">
            {olistApiCaseStudy.architecture.map((item) => (
              <li className="case-study-list-item" key={item}>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="olist-entities-title">
        <p className="section-index">04 /</p>
        <h2 id="olist-entities-title">{labels.entities}</h2>
        <div className="case-study-table-wrap" tabIndex={0}>
          <table className="case-study-table">
            <caption className="sr-only">{labels.entities}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.entity}</th>
                <th scope="col">{labels.collection}</th>
                <th scope="col">{labels.fields}</th>
              </tr>
            </thead>
            <tbody>
              {olistApiCaseStudy.entities.map(([entity, collection, fields]) => (
                <tr key={entity}>
                  <td>{entity}</td>
                  <td>{collection}</td>
                  <td>{fields}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="case-study-section" aria-labelledby="olist-endpoints-title">
        <p className="section-index">05 /</p>
        <h2 id="olist-endpoints-title">{labels.endpoints}</h2>
        <p>{copy.endpointsIntro}</p>
        <div className="case-study-table-wrap" tabIndex={0}>
          <table className="case-study-table">
            <caption className="sr-only">{labels.endpoints}</caption>
            <thead>
              <tr>
                <th scope="col">{labels.scope}</th>
                <th scope="col">{labels.sourceStatus}</th>
                <th scope="col">{labels.verifiedStatus}</th>
              </tr>
            </thead>
            <tbody>
              {olistApiCaseStudy.endpointMatrix.map(([scope, sourceStatus, verifiedStatus]) => (
                <tr key={scope}>
                  <td>{scope}</td>
                  <td>{sourceStatus}</td>
                  <td>{verifiedStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="case-study-columns">
        <section className="case-study-section" aria-labelledby="olist-integrity-title">
          <p className="section-index">06 /</p>
          <h2 id="olist-integrity-title">{labels.integrity}</h2>
          <p>{copy.integrity}</p>
          <ul className="case-study-timeline">
            {copy.rules.map((rule) => (
              <li key={rule}>
                <span className="timeline-dot" aria-hidden="true" />
                <div>
                  <p>{rule}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section className="case-study-section" aria-labelledby="olist-strategy-title">
          <p className="section-index">07 /</p>
          <h2 id="olist-strategy-title">{labels.strategy}</h2>
          <p>{copy.strategy}</p>
          <ul className="case-study-list">
            {olistApiCaseStudy.plannedScenarios.map((scenario) => (
              <li className="case-study-list-item" key={scenario}>
                <p>{scenario}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="olist-evidence-title">
        <p className="section-index">08 /</p>
        <h2 id="olist-evidence-title">{labels.evidence}</h2>
        <div className="case-study-list">
          {olistApiCaseStudy.verifiedCapabilities.map((item) => (
            <div className="case-study-list-item" key={item}>
              <span className="verification-tag verification-confirmed">{labels.confirmed}</span>
              <p>{item}</p>
            </div>
          ))}
          <div className="case-study-list-item">
            <span className="verification-tag verification-limitation">{labels.measured}</span>
            <p>{copy.execution}</p>
          </div>
        </div>
      </section>

      <div className="case-study-highlight-grid">
        <section className="case-study-highlight" aria-labelledby="olist-limitations-title">
          <p className="section-index">09 /</p>
          <h2 id="olist-limitations-title">{labels.limitations}</h2>
          <ul className="case-study-list">
            {olistApiCaseStudy.limitations.map((item) => (
              <li key={item}>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </section>
        <section className="case-study-highlight" aria-labelledby="olist-improvements-title">
          <p className="section-index">10 /</p>
          <h2 id="olist-improvements-title">{labels.improvements}</h2>
          <p>{copy.improvements}</p>
        </section>
      </div>

      <section className="case-study-section" aria-labelledby="olist-source-title">
        <p className="section-index">11 /</p>
        <h2 id="olist-source-title">{labels.source}</h2>
        <p>{olistApiCaseStudy.source}</p>
        <p>{copy.sourceNote}</p>
      </section>
    </article>
  );
}
