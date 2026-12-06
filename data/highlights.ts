export type ScreenKind = 'moods' | 'message' | 'pomodoro' | 'touch' | 'battery' | 'style';

export interface Highlight {
  slug: string;
  title: string;
  /** Short card blurb. */
  text: string;
  /** One photo, or several for a collage tile. */
  images: string[];
  /** Which mini OLED readout to float over the photo. */
  screen: ScreenKind;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    slug: 'moods',
    title: '100+ moods',
    text: 'Blinks, smiles, sulks — over 100 animated faces.',
    images: ['/images/products/emo-living.jpg'],
    screen: 'moods',
  },
  {
    slug: 'silent-messages',
    title: 'silent messages',
    text: 'Kind little notes on screen. No noise, just calm.',
    images: ['/images/hero/hero-banner.jpg'],
    screen: 'message',
  },
  {
    slug: 'pomodoro-timer',
    title: 'pomodoro timer',
    text: 'Built-in focus timer. Work, break, repeat.',
    images: ['/images/gallery/deskimon-sprout.jpg'],
    screen: 'pomodoro',
  },
  {
    slug: 'touch-reactions',
    title: 'reacts to your touch',
    text: 'Pat it and it giggles, dances or pulls a new face.',
    images: ['/images/products/eilik-bot.jpg'],
    screen: 'touch',
  },
  {
    slug: 'self-docking',
    title: 'self-docking',
    text: 'Low battery? It rolls home to charge by itself.',
    images: ['/images/products/vector-x1.jpg'],
    screen: 'battery',
  },
  {
    slug: 'make-it-yours',
    title: 'make it yours',
    text: 'Hats, eye styles and accessories to match your desk.',
    images: ['/images/products/deskimon-duo.jpg'],
    screen: 'style',
  },
];
