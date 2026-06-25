const currentUser = {
  username: 'AnimeHero',
  avatar: '🎮',
  role: 'admin',
  joinedDate: '2024-01-15',
  watchHistory: [
    { showId: 1, date: '2025-01-10', episodesWatched: 5 },
    { showId: 2, date: '2025-01-12', episodesWatched: 3 },
    { showId: 3, date: '2025-01-15', episodesWatched: 4 },
    { showId: 8, date: '2025-02-01', episodesWatched: 6 },
    { showId: 9, date: '2025-02-10', episodesWatched: 8 },
    { showId: 10, date: '2025-02-15', episodesWatched: 3 },
    { showId: 11, date: '2025-02-20', episodesWatched: 7 },
    { showId: 12, date: '2025-03-01', episodesWatched: 4 },
    { showId: 2, date: '2025-03-05', episodesWatched: 5 },
    { showId: 3, date: '2025-03-08', episodesWatched: 6 },
    { showId: 1, date: '2025-03-10', episodesWatched: 10 },
    { showId: 12, date: '2025-03-15', episodesWatched: 3 },
  ],
  reminders: [
    { showId: 2, episode: 45, date: '2025-04-05', time: '20:00' },
    { showId: 12, episode: 13, date: '2025-04-10', time: '19:00' }
  ],
  clubs: [1, 2]
};

const allUsers = [
  { username: 'AnimeHero', avatar: '🎮', role: 'admin', status: 'active', shows: 14, joinedDate: '2024-01-15' },
  { username: 'TitanFan99', avatar: '🧑', role: 'moderator', status: 'active', shows: 8, joinedDate: '2024-02-20' },
  { username: 'SlayerX', avatar: '🦊', role: 'member', status: 'active', shows: 12, joinedDate: '2024-03-05' },
  { username: 'PirateKing', avatar: '🏴‍☠️', role: 'member', status: 'active', shows: 25, joinedDate: '2024-01-30' },
  { username: 'HokageDreamer', avatar: '🍥', role: 'member', status: 'inactive', shows: 6, joinedDate: '2024-04-12' },
  { username: 'WakuWaku', avatar: '🥜', role: 'member', status: 'active', shows: 9, joinedDate: '2024-05-01' },
  { username: 'Alchemist', avatar: '⚗️', role: 'moderator', status: 'active', shows: 18, joinedDate: '2024-02-14' },
  { username: 'AnimeLover', avatar: '👩', role: 'member', status: 'active', shows: 15, joinedDate: '2024-03-22' },
  { username: 'CursedEnergy', avatar: '👻', role: 'member', status: 'active', shows: 7, joinedDate: '2024-06-10' },
  { username: 'PlusUltra', avatar: '💪', role: 'member', status: 'inactive', shows: 4, joinedDate: '2024-07-05' },
  { username: 'Heisenberg', avatar: '🧪', role: 'member', status: 'active', shows: 10, joinedDate: '2024-04-20' },
  { username: 'UpsideDown', avatar: '🔦', role: 'member', status: 'active', shows: 5, joinedDate: '2024-08-15' },
  { username: 'ShadowMonarch', avatar: '👑', role: 'member', status: 'active', shows: 3, joinedDate: '2025-01-10' },
  { username: 'Firefly', avatar: '🍄', role: 'member', status: 'active', shows: 6, joinedDate: '2024-09-01' },
];

export { currentUser, allUsers };
