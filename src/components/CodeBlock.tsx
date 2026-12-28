import { DemoBadge } from "./DemoBadge";

export function CodeBlock({
  language,
  code,
  isDemo,
  demoLabel,
}: {
  language: string;
  code: string;
  isDemo: boolean;
  demoLabel: string;
}) {
  return (
    <div className="code-block">
      <div className="code-header">
        <span>{language}</span>
        {isDemo && <DemoBadge label={demoLabel} />}
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
