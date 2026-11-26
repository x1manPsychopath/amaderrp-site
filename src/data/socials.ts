export type SocialPlatformKey =
  | 'twitch'
  | 'vgen'
  | 'kofi'
  | 'streamlabs'
  | 'instagram'
  | 'threads'
  | 'tiktok'
  | 'linktree';

export interface SocialLink {
  key: SocialPlatformKey;
  platform: string;
  label: string;
  url: string;
  handle: string;
  badge?: string;
}

// Verified 2026-11-26 from https://linktr.ee/amaderp (note single 'r' on Linktree slug).
// Ordered per §4.6 (/links order): Twitch, VGen, Ko-fi, Streamlabs Tips, Instagram, Threads, TikTok, Linktree.
// TikTok top-icon href on https://linktr.ee/amaderp verified in HTML as https://tiktok.com/@amaderrp
// which resolves with HTTP 200 to https://www.tiktok.com/@amaderrp.
export const socials: readonly SocialLink[] = [
  {
    key: 'twitch',
    platform: 'Twitch',
    label: 'Watch live on Twitch',
    url: 'https://www.twitch.tv/amaderrp',
    handle: 'twitch.tv/amaderrp',
    badge: 'Tue / Thu / Sun · 5–10 PM ET',
  },
  {
    key: 'vgen',
    platform: 'VGen',
    label: 'Check out my VGen / Commissions',
    url: 'https://vgen.co/amaderrp',
    handle: 'vgen.co/amaderrp',
    badge: 'OPEN · 5.0 ★ (6 reviews)',
  },
  {
    key: 'kofi',
    platform: 'Ko-fi',
    label: 'Support AmaDerrp on Ko-Fi',
    url: 'https://ko-fi.com/amaderrp',
    handle: 'ko-fi.com/amaderrp',
  },
  {
    key: 'streamlabs',
    platform: 'Streamlabs',
    label: 'Send me a Tip on Streamlabs!',
    url: 'https://streamlabs.com/amaderrp1',
    handle: 'streamlabs.com/amaderrp1',
  },
  {
    key: 'instagram',
    platform: 'Instagram',
    label: "Check out Ama's Instagram",
    url: 'https://www.instagram.com/amaderrp',
    handle: '@amaderrp',
  },
  {
    key: 'threads',
    platform: 'Threads',
    label: 'AmaDerrp on Threads',
    url: 'https://www.threads.com/@amaderrp',
    handle: '@amaderrp',
  },
  {
    key: 'tiktok',
    platform: 'TikTok',
    label: 'AmaDerrp on TikTok',
    url: 'https://www.tiktok.com/@amaderrp',
    handle: '@amaderrp',
  },
  {
    key: 'linktree',
    platform: 'Linktree',
    label: 'AmaDerrp on Linktree',
    url: 'https://linktr.ee/amaderp',
    handle: 'linktr.ee/amaderp',
  },
] as const;

export const socialByKey: Record<SocialPlatformKey, SocialLink> = {
  twitch: socials[0],
  vgen: socials[1],
  kofi: socials[2],
  streamlabs: socials[3],
  instagram: socials[4],
  threads: socials[5],
  tiktok: socials[6],
  linktree: socials[7],
};
