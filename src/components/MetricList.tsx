import type { ProjectMetric } from "../content/schema";
import { ErrorState } from "./ErrorState";

export function MetricList({
  metrics,
  pendingText,
}: {
  metrics: ProjectMetric[];
  pendingText: string;
}) {
  if (!metrics.length) return null;
  const invalid = metrics.some(
    (metric) =>
      !metric.scope || !metric.asOf || !metric.evidence || metric.verification === "pending",
  );
  if (invalid) return <ErrorState title="Metric unavailable" text={pendingText} />;
  return (
    <div className="metric-list">
      {metrics.map((metric) => (
        <div className="metric" key={metric.labelKey}>
          <strong>{metric.value}</strong>
          <span>{metric.labelKey}</span>
          <small>
            {metric.scope} · {metric.asOf}
          </small>
        </div>
      ))}
    </div>
  );
}
