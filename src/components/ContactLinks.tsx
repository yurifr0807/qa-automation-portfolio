import type { ProfileLink } from "../content/profile";

function LinkIcon({ kind }: { kind: ProfileLink["kind"] }) {
  if (kind === "github") return <span aria-hidden="true">GH</span>;
  if (kind === "linkedin") return <span aria-hidden="true">in</span>;
  return <span aria-hidden="true">@</span>;
}

export function ContactLinks({ links }: { links: readonly ProfileLink[] }) {
  return (
    <div className="contact-links" aria-label="Professional links">
      {links
        .filter((link) => link.verification === "confirmed")
        .map((link) => (
          <a
            className="contact-link"
            href={link.href}
            key={link.kind}
            rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
          >
            <LinkIcon kind={link.kind} />
            <span>{link.label}</span>
          </a>
        ))}
    </div>
  );
}
