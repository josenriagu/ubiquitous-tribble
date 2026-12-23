import paltreev from '../../assets/work/paltreev-2000.webp';
import paltreevSmall from '../../assets/work/paltreev-1200.webp';
import chune from '../../assets/work/chune-1000.webp';
import chuneSmall from '../../assets/work/chune-600.webp';
import fraqshares from '../../assets/work/fraqshares-640.webp';
import fraqsharesSmall from '../../assets/work/fraqshares-420.webp';
import fraqsharesWide from '../../assets/work/fraqshares-wide-1600.webp';
import fraqsharesWideSmall from '../../assets/work/fraqshares-wide-1000.webp';
import akasha from '../../assets/work/akasha-1000.webp';
import akashaSmall from '../../assets/work/akasha-600.webp';
import readeo from '../../assets/work/readeo-1000.webp';
import readeoSmall from '../../assets/work/readeo-600.webp';

// A screenshot fills its card, so the width it is drawn at follows the card's
// height as well as its width. These are the drawn widths per layout.
const wideSizes = '(min-width: 1060px) 50rem, (min-width: 700px) 92vw, 37rem';
const narrowSizes = '37rem';

// wide cards span eight of the twelve desktop columns, full ones all twelve,
// the others four. A card with no links shows its status instead.
export const projectList = [
  {
    id: 'paltreev',
    title: 'Paltreev',
    description: 'Hire nearby Nigerian artisans after watching their work.',
    tags: ['React Native', 'Expo', 'Node.js', 'PostgreSQL'],
    links: [],
    status: 'Launching soon',
    wide: true,
    full: true,
    shot: {
      src: paltreev,
      srcSet: `${paltreevSmall} 1200w, ${paltreev} 2000w`,
      sizes: '74rem',
      width: 2000,
      height: 625,
      // keeps the middle phone in view when a narrow card crops the sides
      position: '78% 0',
      alt: 'Three Paltreev screens on phones: the home screen asking "What can we get done today?", the Showroom feed with a newly tiled bathroom posted by a verified plumber, and an artisan\'s profile with a Hire button.',
    },
  },
  {
    id: 'chune',
    title: 'Chune',
    description: "Be an early backer for your favorite artists' releases.",
    tags: ['React', 'Vite', 'Tailwind CSS', 'React Native'],
    links: [{ href: 'https://beta.chune.xyz', text: 'beta.chune.xyz' }],
    wide: true,
    shot: {
      src: chune,
      srcSet: `${chuneSmall} 600w, ${chune} 1000w`,
      sizes: wideSizes,
      width: 1000,
      height: 625,
      position: '0 78%',
      alt: "Chune's home screen, showing top artists, new drops with their cover art, and suggested accounts to follow.",
    },
  },
  {
    id: 'fraq',
    title: 'Fraqshares',
    description: 'Co-invest in verified businesses and real estate listings',
    tags: ['Nuxt', 'Laravel', 'MySQL'],
    links: [{ href: 'https://fraqshares.com', text: 'fraqshares.com' }],
    wide: false,
    shot: {
      src: fraqshares,
      srcSet: `${fraqsharesSmall} 420w, ${fraqshares} 640w`,
      sizes: '(min-width: 1060px) 26rem, 100vw',
      // on tablets this card is as wide as the grid, so it gets a wide image
      tablet: {
        srcSet: `${fraqsharesWideSmall} 1000w, ${fraqsharesWide} 1600w`,
        sizes: '62rem',
      },
      width: 640,
      height: 800,
      alt: "Fraqshares' landing page, headed Buy, sell, and own shares in real estate and businesses.",
    },
  },
  {
    id: 'akasha',
    title: 'AKASHA World',
    description: 'Self-organise and build distributed apps in communities.',
    tags: ['React', 'TypeScript', 'Storybook', 'Open source'],
    links: [
      {
        href: 'https://github.com/josenriagu/akasha-core',
        text: 'Code on GitHub',
      },
      {
        href: 'https://web.archive.org/web/20260204210216/https://akasha.org/world/',
        text: 'Archived site',
      },
    ],
    wide: false,
    shot: {
      src: akasha,
      srcSet: `${akashaSmall} 600w, ${akasha} 1000w`,
      sizes: narrowSizes,
      width: 1000,
      height: 625,
      alt: 'The AKASHA World site, showing the social app on two phones.',
    },
  },
  {
    id: 'readeo',
    title: 'Readeo BookChat',
    description: 'Read picture books together with your little ones.',
    tags: ['React', 'TypeScript'],
    links: [{ href: 'https://www.readeo.com', text: 'readeo.com' }],
    wide: true,
    shot: {
      src: readeo,
      srcSet: `${readeoSmall} 600w, ${readeo} 1000w`,
      sizes: wideSizes,
      width: 1000,
      height: 553,
      alt: "Readeo's home page, showing a BookChat call on a tablet: a picture book open beneath two video feeds.",
    },
  },
];
