import { siGithub } from 'simple-icons';
import type { Dictionary } from '@/get-dictionary';
import { REPOSITORY_URL, SITE_NAME } from '@/lib/site';
import './SiteFooter.css';

type SiteFooterProps = {
  labels: Dictionary['footer'];
};

// The last line of a page: the year, the name of the site and a link to
// its code. The builder fills the whole window, so this line is
// not a bar of the layout: each page puts it under its own content.
export function SiteFooter({ labels }: SiteFooterProps) {
  return (
    <footer className="SiteFooter">
      <span>
        © {new Date().getFullYear()} {SITE_NAME}
      </span>
      <a
        href={REPOSITORY_URL}
        className="SiteFooter__source"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.source}
        title={labels.source}
      >
        {/* The mark of GitHub, from Simple Icons (CC0). */}
        <svg
          className="SiteFooter__icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d={siGithub.path} />
        </svg>
      </a>
    </footer>
  );
}
