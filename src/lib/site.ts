// The address the site is published at. It is used for links that must be
// absolute: the sitemap, canonical links and social preview pictures.
// Set NEXT_PUBLIC_SITE_URL when the site moves to its own domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://chemi-cv.vercel.app';

export const SITE_NAME = 'ChemiCV';

// The portfolio of the person who made this site. The logo in the footer
// leads to it.
export const AUTHOR_URL = 'https://datokadaria.ge';

export const REPOSITORY_URL = 'https://github.com/davidkadaria/chemi-cv';

// The pages of the site, as the part after the language: '' is the builder.
export const PAGES = ['', '/about'] as const;
