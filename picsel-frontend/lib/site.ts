/**
 * PICSEL Hackathon - Three Worlds. One Big Idea.
 * Presented by VESIT-MCA & SPICE (Students' Personality, Intellect and Creativity Enhancement)
 */

export const REGISTRATION_URL = process.env.NEXT_PUBLIC_PICSEL_REGISTRATION_URL ?? ''
export const COMMUNITY_URL = process.env.NEXT_PUBLIC_PICSEL_COMMUNITY_URL ?? ''
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Prefix root-relative public asset paths with basePath for subpath deployments (e.g. GitHub Pages). */
export function assetPath(path: string): string {
  if (!BASE_PATH || !path.startsWith('/')) return path
  return `${BASE_PATH}${path}`
}

export const SITE_CONFIG = {
  name: 'PICSEL',
  subtitle: 'THREE WORLDS. ONE BIG IDEA.',
  institution: 'VESIT-MCA',
  institutionFull: "Vivekanand Education Society's Institute of Technology",
  society: 'SPICE',
  societyFull: "Students' Personality, Intellect and Creativity Enhancement",
  location: 'VESIT Campus, Mumbai',
  dates: 'Friday, 5 February and Saturday, 6 February 2027 · tentative',
  status: 'Tentative dates · two-day, offline hackathon',
}

export const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#worlds', label: 'Challenge Tracks' },
  { href: '#sponsors', label: 'Sponsors' },
  { href: '#prizes', label: 'Awards & Judging' },
  { href: '#timeline', label: 'Timeline' },
  { href: '#faq', label: 'FAQ' },
  { href: '#team', label: 'Team' },
  { href: '#gallery', label: 'Gallery' },
] as const

export type WorldId = 'hub' | 'overworld' | 'nether' | 'the-end'

export interface WorldData {
  id: WorldId
  number: string
  name: string
  badge: string
  subtitle: string
  tagline: string
  description: string
  image: string
  themeColor: string
  glowColor: string
  accentColor: string
  character: string
  characterSpeech: string
  cardSubtitle: string
  buttonLabel: string
  tracks: {
    code: string
    title: string
    category: string
    summary: string
    bullets: string[]
    techFocus: string[]
  }[]
}

export const WORLDS: Record<'overworld' | 'nether' | 'the-end', WorldData> = {
  overworld: {
    id: 'overworld',
    number: 'WORLD 1',
    name: 'OVERWORLD',
    badge: 'WORLD 1 · OVERWORLD',
    subtitle: 'HACKATHON · DETAILS TO BE ANNOUNCED',
    tagline: 'PICSEL is a student hackathon.',
    description:
      'PICSEL is a two-day, offline student hackathon. Challenge details are being finalized.',
    image: assetPath('/picsel/clean-overworld.jpg'),
    themeColor: '#5da433',
    glowColor: 'rgba(93, 164, 51, 0.4)',
    accentColor: '#88e33e',
    character: 'Villager',
    characterSpeech: 'PICSEL brings students together to build and share ideas.',
    cardSubtitle: 'Challenge details are being finalized.',
    buttonLabel: 'VIEW CHALLENGE DETAILS →',
    tracks: [
      {
        code: 'TBA',
        title: 'Challenge Details',
        category: 'Details to be announced',
        summary: 'Challenge statements and details are being finalized.',
        bullets: [
          'Offline, two-day hackathon at VESIT Campus, Mumbai.',
          'Judging criteria and award format are being finalized.',
        ],
        techFocus: ['Details to be announced'],
      },
    ],
  },
  nether: {
    id: 'nether',
    number: 'WORLD 2',
    name: 'NETHER',
    badge: 'WORLD 2 · NETHER',
    subtitle: 'HACKATHON · DETAILS TO BE ANNOUNCED',
    tagline: 'PICSEL is a student hackathon.',
    description:
      'PICSEL is a two-day, offline student hackathon. Challenge details are being finalized.',
    image: assetPath('/picsel/clean-nether.jpg'),
    themeColor: '#e64326',
    glowColor: 'rgba(230, 67, 38, 0.45)',
    accentColor: '#ff773d',
    character: 'Piglin',
    characterSpeech: 'PICSEL brings students together to build and share ideas.',
    cardSubtitle: 'Challenge details are being finalized.',
    buttonLabel: 'VIEW CHALLENGE DETAILS →',
    tracks: [
      {
        code: 'TBA',
        title: 'Challenge Details',
        category: 'Details to be announced',
        summary: 'Challenge statements and details are being finalized.',
        bullets: [
          'Offline, two-day hackathon at VESIT Campus, Mumbai.',
          'Judging criteria and award format are being finalized.',
        ],
        techFocus: ['Details to be announced'],
      },
    ],
  },
  'the-end': {
    id: 'the-end',
    number: 'WORLD 3',
    name: 'THE END',
    badge: 'WORLD 3 · THE END',
    subtitle: 'HACKATHON · DETAILS TO BE ANNOUNCED',
    tagline: 'PICSEL is a student hackathon.',
    description:
      'PICSEL is a two-day, offline student hackathon. Challenge details are being finalized.',
    image: assetPath('/picsel/clean-the-end.jpg'),
    themeColor: '#9c38cf',
    glowColor: 'rgba(156, 56, 207, 0.45)',
    accentColor: '#d670ff',
    character: 'Enderman',
    characterSpeech: 'PICSEL brings students together to build and share ideas.',
    cardSubtitle: 'Challenge details are being finalized.',
    buttonLabel: 'VIEW CHALLENGE DETAILS →',
    tracks: [
      {
        code: 'TBA',
        title: 'Challenge Details',
        category: 'Details to be announced',
        summary: 'Challenge statements and details are being finalized.',
        bullets: [
          'Offline, two-day hackathon at VESIT Campus, Mumbai.',
          'Judging criteria and award format are being finalized.',
        ],
        techFocus: ['Details to be announced'],
      },
    ],
  },
}

export const TIMELINE_STAGES = [
  {
    phase: '00',
    name: 'Orientation',
    world: 'Orientation',
    day: 'Before online round · date and timing to be announced',
    desc: 'Orientation takes place before the online preliminary selection. Its date, timing, format, and details will be announced.',
    tag: 'Schedule to be announced',
    icon: 'book',
  },
  {
    phase: '01',
    name: 'Online Preliminary Selection',
    world: 'Day 0',
    day: 'Day 0 · Online Round',
    desc: 'Participants submit a PPT and prototype online. Submissions are reviewed, and groups are shortlisted for the offline hackathon. Submission dates and instructions will be announced.',
    tag: 'Online round',
    icon: 'compass',
  },
  {
    phase: '02',
    name: 'Day 1 · Main Hackathon',
    world: 'Day 1',
    day: 'Day 1 · Friday, 5 February 2027 · tentative',
    desc: 'The hackathon begins at 9:00 AM. Day 1 includes a midday progress evaluation, lunch, and a second evaluation at 3:00 PM. Submit the project repository and PPT between 4:00 PM and 5:00 PM, followed by shortlisting. Mentorship may take place; no time is set.',
    tag: 'Offline · tentative',
    icon: 'hammer',
  },
  {
    phase: '03',
    name: 'Day 2 · Mystery Element Challenge',
    world: 'Day 2',
    day: 'Day 2 · Saturday, 6 February 2027 · tentative',
    desc: 'The mystery element is revealed at 9:00 AM. Teams implement it until the final window closes between 12:00 PM and 1:00 PM. Further evaluation and shortlisting follow; mentor interactions may take place. Final judging takes place in the next phase.',
    tag: 'Offline · tentative',
    icon: 'trophy',
  },
  {
    phase: '04',
    name: 'Final Judging & Award Ceremony',
    world: 'Final Phase',
    day: 'After Day 2 · date and timing to be announced',
    desc: 'After the Day 2 challenge, final judging determines the selected group for each problem statement across the relevant domains. Winners are announced at the award ceremony. The date and timing for this final phase have not been announced.',
    tag: 'Final phase · schedule to be announced',
    icon: 'award',
  },
]

export const PRIZES = [
  {
    tier: 'Award Format',
    rank: '01',
    reward: 'To be announced',
    badge: 'In progress',
    color: '#4dedf4',
    loot: [
      'Award format is still being finalized.',
      'No prize amounts have been confirmed.',
    ],
  },
  {
    tier: 'Judging Criteria',
    rank: '02',
    reward: 'To be announced',
    badge: 'In progress',
    color: '#e64326',
    loot: [
      'Judging criteria are still being finalized.',
      'No evaluation rubric has been published.',
    ],
  },
  {
    tier: 'Challenge Details',
    rank: '03',
    reward: 'To be announced',
    badge: 'In progress',
    color: '#ffaa00',
    loot: [
      'Challenge statements are still being finalized.',
    ],
  },
]

export const SPECIAL_BOUNTIES = [
  {
    title: 'Two-Day Format',
    reward: 'Confirmed format',
    icon: 'paint',
    description: 'PICSEL is an offline, two-day hackathon.',
  },
  {
    title: 'Challenge Theme',
    reward: 'Confirmed theme',
    icon: 'cpu',
    description: 'The hackathon challenge theme will be announced when confirmed.',
  },
  {
    title: 'Schedule & Judging',
    reward: 'In progress',
    icon: 'heart',
    description: 'Detailed day-wise schedule and judging criteria are being finalized.',
  },
  {
    title: 'Awards',
    reward: 'In progress',
    icon: 'zap',
    description: 'The award format and prize details are being finalized.',
  },
]

export function seeded(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s + 0x6d2b79f5) >>> 0
    let t = s
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
