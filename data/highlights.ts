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
    text: 'Blinks, squints, smiles, sulks and gets grumpy. More than 100 animated OLED expressions, plus little idle animations when it’s left alone.',
    images: [
      '/images/products/vector-x1.jpg',
      '/images/products/eilik-bot.jpg',
      '/images/products/emo-living.jpg',
      '/images/products/loona-pet.jpg',
    ],
    screen: 'moods',
  },
  {
    slug: 'silent-messages',
    title: 'silent messages',
    text: 'Short, encouraging words and smiling animations on screen instead of loud audio. Your workspace stays calm and distraction-free.',
    images: ['/images/hero/hero-banner.jpg'],
    screen: 'message',
  },
  {
    slug: 'pomodoro-timer',
    title: 'pomodoro timer',
    text: 'A built-in focus timer guides you through work sprints and restful breaks with gentle visual cues. Work, break, repeat.',
    images: ['/images/gallery/deskimon-sprout.jpg'],
    screen: 'pomodoro',
  },
  {
    slug: 'touch-reactions',
    title: 'reacts to your touch',
    text: 'Stroke its head, belly or back and it answers with a giggle, a dance or a new face. Two bots side by side will even chat and bicker.',
    images: ['/images/products/eilik-bot.jpg'],
    screen: 'touch',
  },
  {
    slug: 'self-docking',
    title: 'self-docking',
    text: 'Low-power firmware keeps it awake all day, and it rolls back to its magnetic cradle on its own when the battery drops low.',
    images: ['/images/products/vector-x1.jpg'],
    screen: 'battery',
  },
  {
    slug: 'make-it-yours',
    title: 'make it yours',
    text: 'Magnetic accessories, cosmetic hats and eye presets to match your setup. Or get the Deskimon Duo and let two friends share your desk.',
    images: [
      '/images/products/deskimon-duo.jpg',
      '/images/gallery/orbit-companion.jpg',
      '/images/gallery/deskimon-sprout.jpg',
    ],
    screen: 'style',
  },
];
