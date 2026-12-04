// Sites a link is recognised as, so the PDF can show the right icon.
// Every entry: the name of the platform and the hosts that belong to it.
const PLATFORMS = [
  ['linkedin', ['linkedin.com']],
  ['github', ['github.com', 'github.io']],
  ['gitlab', ['gitlab.com']],
  ['bitbucket', ['bitbucket.org']],
  ['stackoverflow', ['stackoverflow.com']],
  ['behance', ['behance.net']],
  ['dribbble', ['dribbble.com']],
  ['figma', ['figma.com']],
  ['medium', ['medium.com']],
  ['youtube', ['youtube.com', 'youtu.be']],
  ['x', ['x.com', 'twitter.com']],
  ['facebook', ['facebook.com', 'fb.com']],
  ['instagram', ['instagram.com']],
  ['tiktok', ['tiktok.com']],
  ['telegram', ['t.me', 'telegram.me']],
  ['whatsapp', ['wa.me', 'whatsapp.com']],
  ['kaggle', ['kaggle.com']],
  ['leetcode', ['leetcode.com']],
  ['researchgate', ['researchgate.net']],
  ['orcid', ['orcid.org']],
  ['googlescholar', ['scholar.google.com']],
] as const;

export type Platform = (typeof PLATFORMS)[number][0] | 'website';

// 'https://www.github.com/user' -> 'github'. A link to any other site is a
// plain 'website'.
export function detectPlatform(url: string): Platform {
  const host = url
    .trim()
    .toLowerCase()
    .replace(/^[a-z]+:\/\//, '')
    .replace(/^www\./, '')
    .split(/[/?#]/)[0];

  for (const [platform, hosts] of PLATFORMS) {
    // The host itself or a part under it: 'user.github.io' is GitHub.
    if (hosts.some((name) => host === name || host.endsWith(`.${name}`))) {
      return platform;
    }
  }
  return 'website';
}

// 'https://www.github.com/user/' -> 'github.com/user': the short form
// printed in the PDF.
export function displayUrl(url: string) {
  return url
    .trim()
    .replace(/^[a-z]+:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}
