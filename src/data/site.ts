export interface StandingNight {
  day: 'Tuesday' | 'Thursday' | 'Sunday';
  shortDay: 'Tue' | 'Thu' | 'Sun';
  title: string;
  category: 'Art';
  cadence: 'Fixed' | 'Flex';
  mark: string;
  time: string;
  summary: string;
  detail: string;
}

export interface CommissionService {
  name: string;
  priceFrom: string;
  description: string;
}

export const site = {
  name: 'AmaDerrp',
  shortName: 'Ama',
  pronouns: 'she/her',
  defaultTitle: 'AmaDerrp — Cozy Art, Cryptid Journals & Streams',
  eyebrow: 'Art Gloop presents',
  headline: 'Cozy art, cryptid journals, and goose chaos.',
  linktreeBio: 'I draw and create art! I have multiple socials come find me there!',
  oneLiner:
    'Digital artist, cozy art streams, character design, cryptid journals, art challenges, and Goose chaos (!honk).',
  community: {
    name: 'Art Gloop',
    description:
      'Her Discord community for announcements, drawing requests, and sharing — home of the Almighty Goose.',
    discordNotice: 'For Discord, ask in stream chat.',
    gooseCommand: '!honk',
  },
  householdCrossPromo: {
    label: 'Also in this house: NeoDerrp',
    name: 'NeoDerrp',
    url: 'https://neoderrp-site.phillips-joshua0108.workers.dev',
  },
  schedule: {
    strip: 'Tue / Thu / Sun · 5–10 PM ET',
    hours: '5:00–10:00 PM ET',
    timezone: 'America/New_York',
    timezoneLabel: 'Eastern Time (ET · America/New_York)',
    saturdayRule: 'Saturday is protected family time — no stream scheduled.',
    standingNights: [
      {
        day: 'Tuesday',
        shortDay: 'Tue',
        title: 'Adventure Tuesday',
        category: 'Art',
        cadence: 'Fixed',
        mark: '🪿',
        time: '5:00–10:00 PM ET',
        summary: 'A regular Tuesday art adventure.',
        detail:
          'Settle in for making things, chatting with Art Gloop, following creative detours, and seeing where the evening decides to go.',
      },
      {
        day: 'Thursday',
        shortDay: 'Thu',
        title: 'Thursday Flex',
        category: 'Art',
        cadence: 'Flex',
        mark: '🎨',
        time: '5:00–10:00 PM ET',
        summary: 'A flexible stream night for whatever feels right that week.',
        detail:
          'The plan can change depending on the week, the project, and what sounds fun. Check the current stream info for that week’s flavour.',
      },
      {
        day: 'Sunday',
        shortDay: 'Sun',
        title: 'Art n Goose Shenanigans',
        category: 'Art',
        cadence: 'Fixed',
        mark: '🌙',
        time: '5:00–10:00 PM ET',
        summary: 'Art, community time, and the statistically inevitable Goose nonsense.',
        detail:
          'Sunday is for art, community hangs, and Goose-related complications. A cozy way to end the week, with no guarantee that anyone — especially Goose — will behave.',
      },
    ] as StandingNight[],
    streamPerks: {
      bitsLadder: [
        { bits: '100 Bits', reward: 'Derp doodle' },
        { bits: '500 Bits', reward: 'Coloured derp doodle' },
        { bits: '1,000 Bits', reward: 'Full derp art piece' },
      ],
      subTiers: [
        { tier: 'Tier 1 — Derpling', perks: 'Community emotes, ad-free viewing, and Art Gloop stream support' },
        { tier: 'Tier 2 — Cryptid', perks: 'Priority drawing requests on stream' },
        { tier: 'Tier 3 — Almighty Goose Circle', perks: 'Priority drawing requests + free art raffle entry' },
      ],
    },
  },
  commissions: {
    // HARD RULE: Prices stay hidden behind showPrices (default false).
    // Never show any banner price. VGen is the only commission route; no DM route anywhere.
    showPrices: false,
    status: 'OPEN',
    ratingLine: '5.0 ★ on VGen',
    reviewCountLine: '5.0 stars (6 reviews)',
    routeNotice: 'Commissions are handled through VGen only — please do not send commission requests by DM.',
    commercialNote:
      'If the artwork will be used for a stream, business, brand, or other commercial purpose, a commercial licence is required.',
    services: [
      {
        name: 'Headshot',
        priceFrom: '$30',
        description: 'Character portrait focused on the head and expression, with clean styling and colour.',
      },
      {
        name: 'Bust-up',
        priceFrom: '$50',
        description: 'Head-to-chest character illustration capturing outfit details, posture, and personality.',
      },
      {
        name: 'Full body',
        priceFrom: '$80',
        description: 'Complete head-to-toe character artwork showing the full outfit, silhouette, and pose.',
      },
    ] as CommissionService[],
  },
  characterImage: {
    src: '/ama-v3-fullbody.png',
    width: 487,
    height: 1024,
    alt: 'AmaDerrp v3 character — teal-haired artist in a deep-teal jacket with ice-crystal trim, black corset, and burgundy belts',
  },
} as const;
