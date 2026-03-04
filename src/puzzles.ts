import { Puzzle } from './types';

// Colour palette matching the four difficulty levels
const C = {
  yellow: '#F9DF6D',
  green: '#A0C35A',
  blue: '#B0C4EF',
  purple: '#BA81C5',
};

export const puzzles: Puzzle[] = [
  // ── Puzzle 1 ──────────────────────────────────────────────────────────────
  {
    id: 1,
    categories: [
      {
        id: '1-y',
        title: 'Ice cream flavours',
        words: ['VANILLA', 'CHOCOLATE', 'STRAWBERRY', 'MINT'],
        level: 'yellow',
        color: C.yellow,
      },
      {
        id: '1-g',
        title: 'Card games',
        words: ['POKER', 'BRIDGE', 'SNAP', 'WAR'],
        level: 'green',
        color: C.green,
      },
      {
        id: '1-b',
        title: '___ room',
        words: ['BALL', 'BED', 'SHOW', 'LIVING'],
        level: 'blue',
        color: C.blue,
      },
      {
        id: '1-p',
        // OVERTIME / OVERCOME / OVERBOARD / OVERCAST
        title: 'OVER___',
        words: ['TIME', 'COME', 'BOARD', 'CAST'],
        level: 'purple',
        color: C.purple,
      },
    ],
  },

  // ── Puzzle 2 ──────────────────────────────────────────────────────────────
  {
    id: 2,
    categories: [
      {
        id: '2-y',
        title: 'Shades of red',
        words: ['CRIMSON', 'SCARLET', 'MAROON', 'RUBY'],
        level: 'yellow',
        color: C.yellow,
      },
      {
        id: '2-g',
        title: 'Deep-space objects',
        words: ['COMET', 'NEBULA', 'QUASAR', 'PULSAR'],
        level: 'green',
        color: C.green,
      },
      {
        id: '2-b',
        // TEAMWORK / NETWORK / FRAMEWORK / OVERWORK
        title: '___work',
        words: ['TEAM', 'NET', 'FRAME', 'OVER'],
        level: 'blue',
        color: C.blue,
      },
      {
        id: '2-p',
        // John Lennon, John Wayne, John Wick, John Travolta
        title: 'Famous Johns',
        words: ['LENNON', 'WAYNE', 'WICK', 'TRAVOLTA'],
        level: 'purple',
        color: C.purple,
      },
    ],
  },

  // ── Puzzle 3 ──────────────────────────────────────────────────────────────
  {
    id: 3,
    categories: [
      {
        id: '3-y',
        title: 'Parts of a tree',
        words: ['BARK', 'ROOT', 'BRANCH', 'LEAF'],
        level: 'yellow',
        color: C.yellow,
      },
      {
        id: '3-g',
        title: 'Olympic sports',
        words: ['ARCHERY', 'FENCING', 'CURLING', 'ROWING'],
        level: 'green',
        color: C.green,
      },
      {
        id: '3-b',
        // BLACKBERRY / BLUEBERRY / STRAWBERRY / GOOSEBERRY
        title: '___berry',
        words: ['BLACK', 'BLUE', 'STRAW', 'GOOSE'],
        level: 'blue',
        color: C.blue,
      },
      {
        id: '3-p',
        // FROSTBITE / SOUNDBITE / SNAKEBITE / LOVEBITE
        title: '___bite',
        words: ['FROST', 'SOUND', 'SNAKE', 'LOVE'],
        level: 'purple',
        color: C.purple,
      },
    ],
  },

  // ── Puzzle 4 ──────────────────────────────────────────────────────────────
  {
    id: 4,
    categories: [
      {
        id: '4-y',
        title: 'Kitchen utensils',
        words: ['WHISK', 'LADLE', 'SPATULA', 'GRATER'],
        level: 'yellow',
        color: C.yellow,
      },
      {
        id: '4-g',
        title: 'Types of cheese',
        words: ['BRIE', 'GOUDA', 'EDAM', 'HAVARTI'],
        level: 'green',
        color: C.green,
      },
      {
        id: '4-b',
        title: 'Dog breeds',
        words: ['HUSKY', 'BEAGLE', 'POODLE', 'COLLIE'],
        level: 'blue',
        color: C.blue,
      },
      {
        id: '4-p',
        // SMARTPHONE / SMARTCAR / SMARTWATCH / SMART TV
        title: 'Smart ___',
        words: ['PHONE', 'CAR', 'WATCH', 'TV'],
        level: 'purple',
        color: C.purple,
      },
    ],
  },

  // ── Puzzle 5 ──────────────────────────────────────────────────────────────
  // Red herring: TANGO & FOXTROT are both dances AND NATO letters —
  // but each word lives in only ONE category here.
  {
    id: 5,
    categories: [
      {
        id: '5-y',
        // TANGO is here (a dance), NOT in NATO
        title: 'Types of dance',
        words: ['TANGO', 'WALTZ', 'SALSA', 'JIVE'],
        level: 'yellow',
        color: C.yellow,
      },
      {
        id: '5-g',
        title: 'Shakespeare plays',
        words: ['HAMLET', 'OTHELLO', 'MACBETH', 'LEAR'],
        level: 'green',
        color: C.green,
      },
      {
        id: '5-b',
        // MOONLIGHT / CANDLELIGHT / FLASHLIGHT / SUNLIGHT
        title: '___light',
        words: ['MOON', 'CANDLE', 'FLASH', 'SUN'],
        level: 'blue',
        color: C.blue,
      },
      {
        id: '5-p',
        // FOXTROT is here (NATO), NOT in dance
        title: 'NATO phonetic alphabet',
        words: ['ALPHA', 'BRAVO', 'DELTA', 'FOXTROT'],
        level: 'purple',
        color: C.purple,
      },
    ],
  },
];
