import { ArrowUpRight, Play } from "lucide-react";

export function LinkedInDemo({ href, primary = false }: { href: string; primary?: boolean }) {
  return (
    <a
      className={primary ? "site-button-primary" : "text-link"}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Play size={15} fill="currentColor" aria-hidden="true" />
      Watch on LinkedIn
      <ArrowUpRight size={16} aria-hidden="true" />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
