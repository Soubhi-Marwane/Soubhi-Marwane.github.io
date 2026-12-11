window.SITE = {
  name: 'Soubhi Marwane',
  github: 'Soubhi-Marwane',
  updated: 'Dec 2026',

  links: {
    email: 'm4n715e7h1c@gmail.com',
    linkedin: '',
    x: 'https://x.com/m4n715X',
  },

  visitors: {
    endpoint: '',
  },

  weather: { place: 'Luoyang', lat: 34.68, lon: 112.45 },

  now: [
    ['Reading', 'The Happiness Hypothesis, Man\u2019s Search for Meaning, Meditations, Thinking Fast and Slow, Atomic Habits, Propaganda'],
    ['Skills', 'Drawing anime (beginner), chess, gym 4 days a week'],
    ['Goals', 'Land a first role in cybersecurity, ship a passive-income stream, and vibe-code small automation tools that save real time. Side quest: get lean, sharpen the stack, stay dangerous.'],
    ['Thinking', 'Brushing up skills, structuring life better'],
  ],

  // The portrait card at the top of the front page. 64 × 64, "#" = ink, "." = paper.
  avatar: {
    title: 'M4N715',
    alt: 'GitHub profile picture',
    image: 'avatar.jpg',
  },

  // Walker: a small mantis.
  walker: {
    frames: [
      [
      '....##......',
      '...#oo#.....',
      '..#oooo#....',
      '...#oo#.....',
      '....##......',
      '...####.....',
      '..#oooo#....',
      '.#oooooo#...',
      '#ooo..ooo#..',
      '#ooo..ooo#..',
      '.##....##...',
      '.#......#...',
      '.#......#...',
      '##......##..',
      '#........#..',
      '............',
      '............'
      ],
      [
      '....##......',
      '...#oo#.....',
      '..#oooo#....',
      '...#oo#.....',
      '....##......',
      '...####.....',
      '..#oooo#....',
      '.#oooooo#...',
      '#ooo..ooo#..',
      '#ooo..ooo#..',
      '.##....##...',
      '.#......#...',
      '.#......#...',
      '.##....##...',
      '..#....#....',
      '.#......#...',
      '##......##..'
      ],
    ],
  },
  reading: [
    { title: 'The Happiness Hypothesis: Ten Ways to Find Happiness and Meaning in Life', author: 'Jonathan Haidt' },
    { title: 'Man\'s Search for Meaning', author: 'Viktor Frankl' },
    { title: 'Meditations', author: 'Marcus Aurelius' },
    { title: 'Thinking, Fast and Slow', author: 'Daniel Kahneman' },
    { title: 'Atomic Habits', author: 'James Clear' },
    { title: 'Propaganda', author: 'Edward Bernays' },
  ],
  kitchen: {
    dishes: ['Drawing anime (beginner)', 'Chess', 'Gym (4 days/week)', 'Coding', 'Reading'],
    pastries: ['Get in shape', 'Brush up knowledge', 'Build passive income', 'Break into cybersecurity', 'Vibe-code automation tools'],
    filled: [],
    favoriteFilling: '',
  },
};

/*
 * The timeline on the front page, and the Chapters page.
 */
window.LIFE = {
  start: '2022-09-01',

  limbs: [
    {
      key: 'physics', name: 'Physics science', start: '2022-09-01', end: '2025-06-30', span: '2022–2025', more: '#/work',
      blurb: 'Bachelor in physics science in Morocco, three years.',
      page: {
        label: '2022–2025', title: 'Physics science', when: 'Sep 2022 – Jun 2025',
        text: 'Three years studying physics science in Morocco.',
        list: [
          ['2022–2023', 'First year'],
          ['2023–2024', 'Second year'],
          ['2024–2025', 'Third year'],
        ],

      },
      leaves: [
        { title: 'First year', year: '2022–2023', text: 'First year of physics science.' },
        { title: 'Second year', year: '2023–2024', text: 'Second year.' },
        { title: 'Third year', year: '2024–2025', text: 'Third year.' }
      ],
    },
    {
      key: 'pause', name: 'Time off', start: '2025-07-01', end: '2025-09-30', span: 'Jul – Sep 2025', more: '#/work',
      blurb: 'Three months off, deciding what to do next.',
      page: {
        label: '2025', title: 'Time off', when: 'Jul – Sep 2025',
        text: 'Three months off to decide what to do next.',
        
      },
      leaves: [
        { title: 'Deciding', year: 'Jul – Sep 2025', text: 'Figuring out the next step.' }
      ],
    },
    {
      key: 'cs', name: 'Computer science', start: '2026-01-01', end: 'now', span: '2026 – now', more: '#/work',
      blurb: 'Bachelor in computer science.',
      page: {
        label: '2026–now', title: 'Computer science', when: 'Jan 2026 – now',
        text: 'Bachelor in computer science.',
        list: [
          ['2026', 'Learning skills'],
          ['2026', 'Building tools'],
          ['2026', 'Building a personal brand'],
        ],

      },
      leaves: [
        { title: 'Learning skills', year: '2026', text: 'Learning new skills.' },
        { title: 'Building tools', year: '2026', text: 'Building small tools.' },
        { title: 'Building a personal brand', year: '2026', text: 'Building a personal brand.' }
      ],
    },
  ],
  vines: [
    { label: 'gym', title: 'Gym', text: 'Working out 4 days a week.' },
    { label: 'reading', title: 'Reading', text: 'Reading books that stay with me.', more: '#/reading' },
    { label: 'coding', title: 'Coding', text: 'Building small tools and automations.' },
    { label: 'drawing', title: 'Drawing', text: 'Drawing anime as a beginner.' },
  ],
  marks: [],

  awards: [],
};
