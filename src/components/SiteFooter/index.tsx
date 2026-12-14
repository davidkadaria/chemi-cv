import type { Dictionary } from '@/get-dictionary';
import { AUTHOR_URL, SITE_NAME } from '@/lib/site';
import './SiteFooter.css';

type SiteFooterProps = {
  labels: Dictionary['footer'];
};

// The last line of a page: the year, the name of the site, what it is, and
// the mark of its author, which leads to the author's portfolio. The
// builder fills the whole window, so this line is not a bar of the layout:
// each page puts it under its own content.
export function SiteFooter({ labels }: SiteFooterProps) {
  return (
    <footer className="SiteFooter">
      <span>
        © {new Date().getFullYear()} {SITE_NAME}
      </span>
      <span>{labels.tagline}</span>
      <a
        href={AUTHOR_URL}
        className="SiteFooter__author"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={labels.portfolio}
        title={labels.portfolio}
      >
        {/* The logo of the portfolio: the letters D and K. */}
        <svg
          className="SiteFooter__logo"
          viewBox="0 0 264 214"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 12h60c50 0 90 40 90 95s-40 95-90 95H12V12Z"
            stroke="currentColor"
            strokeWidth="24"
            strokeLinejoin="round"
          />
          <path
            d="M182 12v190M182 107l70-95M182 107l70 95"
            stroke="currentColor"
            strokeWidth="24"
            strokeLinecap="round"
          />
          <circle cx="72" cy="107" r="10" fill="currentColor" />
        </svg>
      </a>
    </footer>
  );
}
