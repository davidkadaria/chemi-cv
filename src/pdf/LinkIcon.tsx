import { Circle, Path, Svg } from '@react-pdf/renderer';
import {
  siBehance,
  siBitbucket,
  siDribbble,
  siFacebook,
  siFigma,
  siGithub,
  siGitlab,
  siGooglescholar,
  siInstagram,
  siKaggle,
  siLeetcode,
  siMedium,
  siOrcid,
  siResearchgate,
  siStackoverflow,
  siTelegram,
  siTiktok,
  siWhatsapp,
  siX,
  siYoutube,
} from 'simple-icons';
import type { Platform } from '@/lib/platform';

// The brand marks come from Simple Icons (CC0), drawn on a 24 by 24 grid.
const BRANDS: Partial<Record<Platform, string>> = {
  behance: siBehance.path,
  bitbucket: siBitbucket.path,
  dribbble: siDribbble.path,
  facebook: siFacebook.path,
  figma: siFigma.path,
  github: siGithub.path,
  gitlab: siGitlab.path,
  googlescholar: siGooglescholar.path,
  instagram: siInstagram.path,
  kaggle: siKaggle.path,
  leetcode: siLeetcode.path,
  medium: siMedium.path,
  orcid: siOrcid.path,
  researchgate: siResearchgate.path,
  stackoverflow: siStackoverflow.path,
  telegram: siTelegram.path,
  tiktok: siTiktok.path,
  whatsapp: siWhatsapp.path,
  x: siX.path,
  youtube: siYoutube.path,
};

// Simple Icons has no LinkedIn mark. This is the "in" glyph of Font Awesome
// Free (CC BY 4.0), drawn on a 448 by 512 grid.
const LINKEDIN =
  'M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 148.6z';

type LinkIconProps = {
  platform: Platform;
  color: string;
  // Width and height in points.
  size: number;
};

// The small picture printed before a link: the mark of the site it leads
// to, or a globe for any other website.
export function LinkIcon({ platform, color, size }: LinkIconProps) {
  if (platform === 'linkedin') {
    return (
      <Svg viewBox="0 0 448 512" width={size} height={size}>
        <Path d={LINKEDIN} fill={color} />
      </Svg>
    );
  }

  const brand = BRANDS[platform];
  if (brand) {
    return (
      <Svg viewBox="0 0 24 24" width={size} height={size}>
        <Path d={brand} fill={color} />
      </Svg>
    );
  }

  return (
    <Svg viewBox="0 0 24 24" width={size} height={size}>
      <Circle
        cx="12"
        cy="12"
        r="10"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
      <Path d="M2 12h20" stroke={color} strokeWidth={2} fill="none" />
      <Path
        d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
        stroke={color}
        strokeWidth={2}
        fill="none"
      />
    </Svg>
  );
}
