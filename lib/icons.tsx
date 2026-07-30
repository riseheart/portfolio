import { type IconType } from 'react-icons';
import { SiGmail, SiGithub, SiFacebook } from 'react-icons/si';
import { FaLinkedin, FaXTwitter } from 'react-icons/fa6';

export interface BrandIcon {
  Icon: IconType;
  /** Brand color. If omitted, icon inherits currentColor (theme-adaptive). */
  color?: string;
}

export const SOCIAL_ICONS: Record<string, BrandIcon> = {
  email: { Icon: SiGmail, color: '#EA4335' },
  github: { Icon: SiGithub }, // adaptive — black on light, white on dark
  linkedin: { Icon: FaLinkedin, color: '#0A66C2' },
  facebook: { Icon: SiFacebook, color: '#1877F2' },
  x: { Icon: FaXTwitter }, // adaptive — black on light, white on dark
};
