const clubs = [
  {
    id: 1,
    name: 'Shonen Supremacy',
    description: 'A club for fans of the greatest shonen anime. Discuss the latest arcs, power systems, and epic battles!',
    cover: '🔥',
    members: ['TitanFan99', 'SlayerX', 'PirateKing', 'HokageDreamer', 'PlusUltra'],
    discussions: [
      {
        id: 1,
        author: 'PirateKing',
        avatar: '🏴‍☠️',
        title: 'Best shonen power system?',
        content: 'I think Nen from HxH is the most complex. What do you all think?',
        replies: [
          { author: 'SlayerX', avatar: '🦊', content: 'Breathing styles from Demon Slayer are underrated!' },
          { author: 'HokageDreamer', avatar: '🍥', content: 'Chakra system will always be peak for me.' }
        ],
        timestamp: '2025-03-20T10:30:00'
      },
      {
        id: 2,
        author: 'TitanFan99',
        avatar: '🧑',
        title: 'Top 5 shonen openings of all time',
        content: 'My list: 1. Unravel (Tokyo Ghoul), 2. Guren no Yumiya (AoT), 3. The Day (MHA), 4. Again (FMAB), 5. Blue Bird (Naruto)',
        replies: [
          { author: 'PlusUltra', avatar: '💪', content: 'No Demon Slayer OP? That Gurenge slaps!' }
        ],
        timestamp: '2025-03-22T14:15:00'
      }
    ],
    polls: [
      {
        id: 1,
        question: 'Best shonen anime of 2024?',
        options: [
          { text: 'Solo Leveling', votes: 45 },
          { text: 'Jujutsu Kaisen S2', votes: 38 },
          { text: 'Demon Slayer S4', votes: 32 },
          { text: 'My Hero Academia S7', votes: 15 }
        ],
        totalVotes: 130
      }
    ]
  },
  {
    id: 2,
    name: 'Anime & Chill',
    description: 'Casual discussions about anime, manga, and Japanese culture. All genres welcome!',
    cover: '🍿',
    members: ['WakuWaku', 'Alchemist', 'AnimeLover', 'CursedEnergy'],
    discussions: [
      {
        id: 3,
        author: 'WakuWaku',
        avatar: '🥜',
        title: 'Most wholesome anime moments',
        content: 'Anya saying "waku waku" cures all sadness. Share your favorite wholesome moments!',
        replies: [
          { author: 'Alchemist', avatar: '⚗️', content: 'The Nina Tucker episode... wait, that\'s not wholesome at all 😢' }
        ],
        timestamp: '2025-03-21T08:00:00'
      }
    ],
    polls: [
      {
        id: 2,
        question: 'Favorite anime genre?',
        options: [
          { text: 'Action/Shonen', votes: 52 },
          { text: 'Romance/Slice of Life', votes: 34 },
          { text: 'Thriller/Mystery', votes: 28 },
          { text: 'Fantasy/Isekai', votes: 41 }
        ],
        totalVotes: 155
      }
    ]
  },
  {
    id: 3,
    name: 'TV Series Addicts',
    description: 'For fans of western TV shows — dramas, thrillers, sci-fi, and everything in between.',
    cover: '📺',
    members: ['UpsideDown', 'Heisenberg', 'Firefly'],
    discussions: [
      {
        id: 4,
        author: 'Heisenberg',
        avatar: '🧪',
        title: 'Shows that stuck the landing',
        content: 'Breaking Bad had the perfect ending. What other shows ended on a high note?',
        replies: [
          { author: 'Firefly', avatar: '🍄', content: 'The Last of Us Season 1 ended beautifully.' }
        ],
        timestamp: '2025-03-19T16:45:00'
      }
    ],
    polls: [
      {
        id: 3,
        question: 'Best TV drama of all time?',
        options: [
          { text: 'Breaking Bad', votes: 67 },
          { text: 'The Sopranos', votes: 42 },
          { text: 'The Wire', votes: 38 },
          { text: 'Game of Thrones', votes: 25 }
        ],
        totalVotes: 172
      }
    ]
  }
];

export default clubs;
