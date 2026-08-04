import type { ImageMetadata } from 'astro';

import leaderImg from '../assets/image_1.avif';
import communityImg from '../assets/ghss_1.avif';
import teamsImg from '../assets/image-1_1.avif';
import nextGenImg from '../assets/zcdasfs_1.avif';

import scottImg from '../assets/Scott_1.avif';
import austinImg from '../assets/Austin_1.avif';
import samuelImg from '../assets/Samuel_1.avif';
import mawuliImg from '../assets/Mawuli_1.avif';

export const REGISTER_URL = 'https://paystack.com/pay/anchor-conf';
export const MAP_URL = 'https://maps.app.goo.gl/aT4DxTqgppwfQm4X9';
export const EVENT_DATE = 'September 17–18, 2026 · 9 AM';
export const EMAIL_URL =
  'mailto:info@gracecentre.church?subject=About%20Anchor%20Conference';
export const PHONE = '+233 (0) 27 434 3535';
export const PHONE_URL = 'tel:+233274343535';

export const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#speakers', label: 'Speakers' },
  { href: '#venue', label: 'Venue' },
  { href: '#contact', label: 'Contact' },
] as const;

export interface Feature {
  title: string;
  blurb: string;
  image: ImageMetadata;
}

export const FEATURES: Feature[] = [
  {
    title: 'Gospel-Shaped Leader',
    blurb: 'Leading from a place of grace, not performance.',
    image: leaderImg,
  },
  {
    title: 'Gospel-Shaped Community',
    blurb: 'Cultivating a church culture of hospitality and service.',
    image: communityImg,
  },
  {
    title: 'Gospel-Shaped Teams',
    blurb: 'Building strong, mission-driven leadership teams.',
    image: teamsImg,
  },
  {
    title: 'Next Generation Leaders',
    blurb: 'Equipping the next wave for lasting impact.',
    image: nextGenImg,
  },
];

export interface Session {
  title: string;
  focus: string;
  points: string[];
}

export interface ScheduleDay {
  day: string;
  date: string;
  /** Day 1 uses the blue accent, day 2 the brand orange. */
  accent: 'blue' | 'brand';
  sessions: Session[];
}

export const SCHEDULE: ScheduleDay[] = [
  {
    day: 'Day 1',
    date: 'September 17, 2026',
    accent: 'blue',
    sessions: [
      {
        title: 'Gospel-Shaped Leader: The Heart of a Transformational Leader',
        focus: 'The gospel’s work in the leader’s own heart.',
        points: [
          'Understanding how the gospel anchors identity and character.',
          'Leading with humility, dependence on the Spirit, and personal integrity.',
          'Avoiding burnout: Leading from a place of grace, not performance.',
          'Practical habits of spiritual renewal for leaders.',
        ],
      },
      {
        title:
          'Gospel-Shaped Community: Cultivating a Culture of Hospitality and Service',
        focus: 'Creating a church culture that reflects Christ’s love.',
        points: [
          'Shaping a congregation that embodies gospel-driven hospitality.',
          'Building a culture of collaboration and shared owner of vision.',
          'Practical strategies for engaging and discipling people in a gospel-shaped way.',
          'Overcoming barriers to community and connection in the local church.',
        ],
      },
    ],
  },
  {
    day: 'Day 2',
    date: 'September 18, 2026',
    accent: 'brand',
    sessions: [
      {
        title: 'Gospel-Shaped Teams: Forming and Transforming Your Leadership Team',
        focus: 'Building strong, healthy, and mission-driven teams.',
        points: [
          'Biblical foundations of teamwork in ministry.',
          'Leading with trust, accountability, and shared vision.',
          'Discipling your leadership team for spiritual and ministry effectiveness.',
          'Conflict resolution and unity-building within leadership teams.',
        ],
      },
      {
        title: 'Next Generation Leaders: Leading Well Today for the Sake of the Future',
        focus: 'Raising up faithful leaders for the next generation.',
        points: [
          'Identifying and mentoring emerging leaders in the church.',
          'Creating a discipleship pipeline for long-term leadership sustainability.',
          'Engaging younger generations with gospel-centered leadership models.',
          'Practical steps to transition leadership well for future impact.',
        ],
      },
    ],
  },
];

export interface Speaker {
  name: string;
  affiliation: string;
  image: ImageMetadata;
}

export const SPEAKERS: Speaker[] = [
  {
    name: 'Scott Nichols',
    affiliation: 'Gospelife Church, Chicago - USA',
    image: scottImg,
  },
  {
    name: 'Austin Adams',
    affiliation: 'Calvary Church, Missouri - USA',
    image: austinImg,
  },
  {
    name: 'Samuel Boateng',
    affiliation: 'Redeemer City Church, Accra - Ghana',
    image: samuelImg,
  },
  {
    name: 'Mawuli Tsikata',
    affiliation: 'Grace Centre Church, Accra - Ghana',
    image: mawuliImg,
  },
];
