export interface PortraitPhoto {
  id: string;
  src: string;
  alt: string;
  objectPosition: string;
  chapterLabel: string;
  title: string;
  poeticLine: string;
}

export const birthdayConfig = {
  recipient: {
    fullName: 'Yahaya Himrat',
    firstName: 'Himrat',
    monogram: 'YH',
  },

  opening: {
    eyebrow: 'For Yahaya Himrat',
    message:
      'A special little world was created just for you, Yahaya Himrat. Are you ready? ❤️',
    ctaLabel: 'Open Your Surprise',
    revealEyebrow: 'Happy Birthday',
    revealHeadline: 'Yahaya Himrat',
    revealSubtitle:
      'May this new year surround you with grace, serenity, and endless reasons to smile.',
    enterLabel: 'Continue',
    revealPhotoId: 'joy',
  },

  hero: {
    badge: 'Celebrating Yahaya Himrat',
    headlinePrefix: 'Happy Birthday,',
    headlineName: 'Yahaya Himrat',
    supportingMessage:
      'Today, the world celebrates someone truly special. And I have something beautiful prepared just for you.',
    ctaLabel: 'Open Your Surprise',
    heroPhotoId: 'poise',
  },

  photos: [
    {
      id: 'poise',
      src: '/images/himrat-2.jpg',
      alt: 'Yahaya Himrat in royal purple Adire attire with draped black shawl and gold earrings',
      objectPosition: '50% 16%',
      chapterLabel: 'I · Radiance',
      title: 'Effortless Grace',
      poeticLine:
        'A quiet elegance that turns ordinary sunlight into something unforgettable.',
    },
    {
      id: 'regal',
      src: '/images/himrat-1.jpg',
      alt: 'Yahaya Himrat seated gracefully in royal purple Adire gown and black shawl',
      objectPosition: '50% 12%',
      chapterLabel: 'II · Poise',
      title: 'Regal & Timeless',
      poeticLine:
        'Poised, warm, and unmistakably radiant — carrying beauty with natural ease.',
    },
    {
      id: 'joy',
      src: '/images/himrat-3.jpg',
      alt: 'Yahaya Himrat smiling warmly in royal purple Adire attire and matching headwrap',
      objectPosition: '50% 15%',
      chapterLabel: 'III · Joy',
      title: 'Pure Sunlight',
      poeticLine:
        'A smile that lights up every room and makes every moment worth celebrating.',
    },
  ] as PortraitPhoto[],

  wishes: {
    eyebrow: 'A Birthday Wish',
    headline: 'Make a Wish, Himrat',
    cakeMessage:
      'Close your eyes, hold every quiet prayer close to your heart, and welcome a year filled with peace, light, and answered hopes.',
    wishedHeadline: 'May Every Wish Come True',
    wishedSubtext:
      'May every blessing you held in that moment unfold gently and beautifully in the year ahead.',
    blowLabel: 'Blow Out the Candles',
    relightLabel: 'Light the Candles Again',
    spotlightEyebrow: 'In Every Frame',
    spotlightTitle: 'Three Moments of Grace',
  },

  gallery: {
    eyebrow: 'Portraits',
    headline: 'Crowned in Grace',
    subheadline:
      'A quiet celebration of the warmth, poise, and unmistakable light you bring into every space.',
    keepsakeEyebrow: 'A Little Birthday Gift',
    keepsakeTitle: 'Wishing You Every Good Thing',
    keepsakeBody:
      'May your days ahead overflow with soft mornings, heartfelt laughter, gentle peace, and every joy your heart deserves.',
  },

  personalLetter: {
    sectionEyebrow: 'From the Heart',
    sectionTitle: 'A Little Something From My Heart ❤️',
    salutation: 'Dear Yahaya Himrat,',
    paragraphs: [
      'Today is all about celebrating you, and I just want you to know how special you are. May this new chapter of your life bring you endless happiness, beautiful opportunities, good health and countless reasons to smile.',
      'You deserve beautiful things, genuine happiness and every good thing life has to offer. Never stop shining, never stop being your wonderful self, and always remember that you are deeply appreciated.',
      'May Allah bless your new age, guide your steps, protect you and grant you the beautiful desires of your heart.',
    ],
    highlightClosing: 'Happy Birthday, Beautiful. ❤️',
    signature: 'With love, always.',
  },

  finale: {
    eyebrow: 'Always Celebrated',
    headline: 'Keep Shining, Beautiful.',
    wish: 'May your year ahead be as vibrant, graceful, and unforgettable as you are. Happy Birthday, Yahaya Himrat.',
    photoId: 'joy',
    celebrateButton: 'Celebrate Again',
    replayButton: 'Replay Opening',
    footerNote: 'Made with love for Yahaya Himrat',
  },
} as const;
