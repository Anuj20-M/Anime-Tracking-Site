const shows = [
  {
    id: 1,
    title: 'Attack on Titan',
    cover: 'https://cdn.myanimelist.net/images/anime/10/47347l.jpg',
    genre: ['Action', 'Drama', 'Fantasy'],
    episodes: 87,
    watchedEpisodes: 87,
    status: 'completed',
    rating: 9.0,
    year: 2013,
    language: 'Japanese',
    synopsis: 'In a world where humanity lives within enormous walled cities to protect themselves from Titans — gigantic humanoid creatures — young Eren Yeager vows to destroy every last Titan after a devastating attack on his hometown.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/attack-on-titan' },
      { name: 'Funimation', url: 'https://www.funimation.com/shows/attack-on-titan/' }
    ],
    seasons: 4,
    reviews: [
      { user: 'TitanFan99', avatar: '🧑', rating: 10, text: 'Masterpiece of storytelling with incredible world-building.', spoiler: false },
      { user: 'AnimeLover', avatar: '👩', rating: 9, text: 'The ending was controversial but the journey was phenomenal.', spoiler: true }
    ]
  },
  {
    id: 2,
    title: 'Demon Slayer',
    cover: 'https://cdn.myanimelist.net/images/anime/1286/99889l.jpg',
    genre: ['Action', 'Supernatural', 'Adventure'],
    episodes: 55,
    watchedEpisodes: 44,
    status: 'watching',
    rating: 8.7,
    year: 2019,
    language: 'Japanese',
    synopsis: 'Tanjiro Kamado, a kind-hearted boy who sells charcoal for a living, finds his family slaughtered by a demon. His sister Nezuko is the sole survivor, but she has been turned into a demon. Tanjiro sets out to become a demon slayer to avenge his family and cure his sister.',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/title/81091393' },
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/demon-slayer' }
    ],
    seasons: 4,
    reviews: [
      { user: 'SlayerX', avatar: '🦊', rating: 9, text: 'Ufotable animation is next level. Every fight scene is a visual spectacle!', spoiler: false }
    ]
  },
  {
    id: 3,
    title: 'Jujutsu Kaisen',
    cover: 'https://cdn.myanimelist.net/images/anime/1171/109222l.jpg',
    genre: ['Action', 'Supernatural', 'School'],
    episodes: 47,
    watchedEpisodes: 24,
    status: 'watching',
    rating: 8.8,
    year: 2020,
    language: 'Japanese',
    synopsis: 'Yuji Itadori, a high school student with exceptional physical abilities, joins a secret organization of sorcerers to kill a powerful Curse named Ryomen Sukuna, of whom Yuji becomes the host.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/jujutsu-kaisen' }
    ],
    seasons: 2,
    reviews: [
      { user: 'CursedEnergy', avatar: '👻', rating: 9, text: 'Gojo Satoru alone makes this show a 10/10.', spoiler: false }
    ]
  },
  {
    id: 4,
    title: 'One Piece',
    cover: 'https://cdn.myanimelist.net/images/anime/6/73245l.jpg',
    genre: ['Action', 'Adventure', 'Comedy'],
    episodes: 1100,
    watchedEpisodes: 400,
    status: 'on-hold',
    rating: 8.9,
    year: 1999,
    language: 'Japanese',
    synopsis: 'Monkey D. Luffy sets off on an adventure to find the legendary treasure One Piece and become the King of Pirates. Along the way, he assembles a diverse crew of pirates called the Straw Hat Pirates.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/one-piece' },
      { name: 'Netflix', url: 'https://www.netflix.com/title/80107103' }
    ],
    seasons: 21,
    reviews: [
      { user: 'PirateKing', avatar: '🏴‍☠️', rating: 10, text: 'The greatest adventure story ever told. Worth every episode.', spoiler: false }
    ]
  },
  {
    id: 5,
    title: 'Naruto Shippuden',
    cover: 'https://cdn.myanimelist.net/images/anime/5/17407l.jpg',
    genre: ['Action', 'Adventure', 'Martial Arts'],
    episodes: 500,
    watchedEpisodes: 500,
    status: 'completed',
    rating: 8.3,
    year: 2007,
    language: 'Japanese',
    synopsis: 'Naruto Uzumaki returns to the Hidden Leaf Village after two and a half years of training to face the growing threat of the Akatsuki organization while pursuing his dream of becoming Hokage.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/naruto-shippuden' }
    ],
    seasons: 21,
    reviews: [
      { user: 'HokageDreamer', avatar: '🍥', rating: 8, text: 'Amazing story but too many fillers. Skip filler episodes for the best experience.', spoiler: false }
    ]
  },
  {
    id: 6,
    title: 'Death Note',
    cover: 'https://cdn.myanimelist.net/images/anime/9/9453l.jpg',
    genre: ['Thriller', 'Mystery', 'Psychological'],
    episodes: 37,
    watchedEpisodes: 0,
    status: 'plan-to-watch',
    rating: 9.0,
    year: 2006,
    language: 'Japanese',
    synopsis: 'A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it. He decides to use it to eliminate criminals and create a utopian world, but a brilliant detective stands in his way.',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/title/70204970' },
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/death-note' }
    ],
    seasons: 1,
    reviews: []
  },
  {
    id: 7,
    title: 'My Hero Academia',
    cover: 'https://cdn.myanimelist.net/images/anime/10/78745l.jpg',
    genre: ['Action', 'Superhero', 'School'],
    episodes: 138,
    watchedEpisodes: 88,
    status: 'dropped',
    rating: 7.9,
    year: 2016,
    language: 'Japanese',
    synopsis: 'In a world where most people have superpowers called "Quirks," a quirkless boy named Izuku Midoriya dreams of becoming a hero. After a chance encounter with the greatest hero, All Might, his life changes forever.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/my-hero-academia' },
      { name: 'Funimation', url: 'https://www.funimation.com/shows/my-hero-academia/' }
    ],
    seasons: 7,
    reviews: [
      { user: 'PlusUltra', avatar: '💪', rating: 7, text: 'Started strong but quality declined after season 3.', spoiler: false }
    ]
  },
  {
    id: 8,
    title: 'Spy x Family',
    cover: 'https://cdn.myanimelist.net/images/anime/1441/122795l.jpg',
    genre: ['Comedy', 'Action', 'Slice of Life'],
    episodes: 37,
    watchedEpisodes: 37,
    status: 'completed',
    rating: 8.6,
    year: 2022,
    language: 'Japanese',
    synopsis: 'A spy must build a fake family to execute a mission, not realizing that the girl he adopts is a telepath and the woman he marries is an assassin. Together, they try to maintain their cover while going about their daily lives.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/spy-x-family' },
      { name: 'Netflix', url: 'https://www.netflix.com/title/81511410' }
    ],
    seasons: 2,
    reviews: [
      { user: 'WakuWaku', avatar: '🥜', rating: 9, text: 'Anya is the most adorable anime character ever! Waku waku!', spoiler: false }
    ]
  },
  {
    id: 9,
    title: 'Fullmetal Alchemist: Brotherhood',
    cover: 'https://cdn.myanimelist.net/images/anime/1223/96541l.jpg',
    genre: ['Action', 'Adventure', 'Drama', 'Fantasy'],
    episodes: 64,
    watchedEpisodes: 64,
    status: 'completed',
    rating: 9.2,
    year: 2009,
    language: 'Japanese',
    synopsis: 'Two brothers use alchemy to try to resurrect their dead mother, but the attempt goes horribly wrong. They embark on a journey to find the Philosopher\'s Stone to restore their bodies while uncovering a government conspiracy.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/fullmetal-alchemist-brotherhood' },
      { name: 'Netflix', url: 'https://www.netflix.com/title/70204980' }
    ],
    seasons: 1,
    reviews: [
      { user: 'Alchemist', avatar: '⚗️', rating: 10, text: 'The #1 anime of all time for a reason. Perfect pacing, characters, and conclusion.', spoiler: false }
    ]
  },
  {
    id: 10,
    title: 'Stranger Things',
    cover: 'https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_.jpg',
    genre: ['Sci-Fi', 'Horror', 'Drama'],
    episodes: 34,
    watchedEpisodes: 25,
    status: 'watching',
    rating: 8.7,
    year: 2016,
    language: 'English',
    synopsis: 'In the small town of Hawkins, Indiana, a group of young friends witness supernatural forces and secret government exploits. As they search for answers, they unravel a series of extraordinary mysteries.',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/title/80057281' }
    ],
    seasons: 4,
    reviews: [
      { user: 'UpsideDown', avatar: '🔦', rating: 9, text: 'Season 4 was absolutely incredible. Best season yet!', spoiler: true }
    ]
  },
  {
    id: 11,
    title: 'Breaking Bad',
    cover: 'https://m.media-amazon.com/images/M/MV5BYmQ4YWMxYjUtNjZmYi00MDQ1LWFjMjMtNjA5ZDdiYjdiODU5XkEyXkFqcGdeQXVyMTMzNDExODE5._V1_.jpg',
    genre: ['Drama', 'Crime', 'Thriller'],
    episodes: 62,
    watchedEpisodes: 62,
    status: 'completed',
    rating: 9.5,
    year: 2008,
    language: 'English',
    synopsis: 'A high school chemistry teacher diagnosed with terminal lung cancer teams up with a former student to manufacture and sell methamphetamine to secure his family\'s financial future.',
    streaming: [
      { name: 'Netflix', url: 'https://www.netflix.com/title/70143836' }
    ],
    seasons: 5,
    reviews: [
      { user: 'Heisenberg', avatar: '🧪', rating: 10, text: 'Greatest TV show ever made. The character development is unmatched.', spoiler: false }
    ]
  },
  {
    id: 12,
    title: 'Solo Leveling',
    cover: 'https://cdn.myanimelist.net/images/anime/1826/138388l.jpg',
    genre: ['Action', 'Fantasy', 'Adventure'],
    episodes: 24,
    watchedEpisodes: 12,
    status: 'watching',
    rating: 8.5,
    year: 2024,
    language: 'Japanese',
    synopsis: 'In a world where hunters — human warriors who possess supernatural abilities — must battle deadly monsters to protect humanity, Sung Jinwoo, the weakest hunter of all mankind, finds a hidden dungeon and gains a mysterious power.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/solo-leveling' }
    ],
    seasons: 2,
    reviews: [
      { user: 'ShadowMonarch', avatar: '👑', rating: 9, text: 'The power progression is incredibly satisfying. Animation quality is top tier.', spoiler: false }
    ]
  },
  {
    id: 13,
    title: 'Vinland Saga',
    cover: 'https://cdn.myanimelist.net/images/anime/1500/103005l.jpg',
    genre: ['Action', 'Adventure', 'Drama', 'Historical'],
    episodes: 48,
    watchedEpisodes: 0,
    status: 'plan-to-watch',
    rating: 8.8,
    year: 2019,
    language: 'Japanese',
    synopsis: 'Thorfinn, the son of one of the Vikings\' greatest warriors, grows up on the battlefield. He spends his childhood in a quest to avenge his father\'s death by killing his father\'s murderer, the mercenary leader Askeladd.',
    streaming: [
      { name: 'Crunchyroll', url: 'https://www.crunchyroll.com/vinland-saga' },
      { name: 'Netflix', url: 'https://www.netflix.com/title/80237312' }
    ],
    seasons: 2,
    reviews: []
  },
  {
    id: 14,
    title: 'The Last of Us',
    cover: 'https://m.media-amazon.com/images/M/MV5BZGUyNzgyZWQtZjk4ZC00OWVkLTlhZGQtMzk2NTAzMjY1ZDc3XkEyXkFqcGc@._V1_.jpg',
    genre: ['Drama', 'Action', 'Post-Apocalyptic'],
    episodes: 16,
    watchedEpisodes: 9,
    status: 'on-hold',
    rating: 8.8,
    year: 2023,
    language: 'English',
    synopsis: 'In a post-apocalyptic world ravaged by a fungal infection, a hardened survivor is hired to smuggle a 14-year-old girl out of a quarantine zone. What starts as a small job soon becomes a brutal, heartbreaking journey.',
    streaming: [
      { name: 'HBO Max', url: 'https://www.hbomax.com/the-last-of-us' }
    ],
    seasons: 2,
    reviews: [
      { user: 'Firefly', avatar: '🍄', rating: 9, text: 'Episode 3 alone is one of the best hours of television ever produced.', spoiler: true }
    ]
  }
];

export default shows;
