import type { TimelineEntry } from "../content/profile";

export function ProfessionalTimeline({
  entries,
  pendingLabel,
}: {
  entries: readonly TimelineEntry[];
  pendingLabel: string;
}) {
  return (
    <ol className="professional-timeline">
      {entries.map((entry) => (
        <li className="timeline-entry" key={`${entry.organization}-${entry.title}`}>
          <div className="timeline-marker" aria-hidden="true" />
          <div>
            <div className="timeline-heading">
              <h3>{entry.title}</h3>
              <span className="timeline-period">{entry.period}</span>
            </div>
            <p className="timeline-organization">{entry.organization}</p>
            <p>{entry.description}</p>
            {entry.verification === "pending" && <span className="badge">{pendingLabel}</span>}
          </div>
        </li>
      ))}
    </ol>
  );
}
