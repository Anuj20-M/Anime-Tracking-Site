import { createContext, useContext, useState } from 'react';
import showsData from '../data/shows';
import clubsData from '../data/clubs';
import { currentUser as userData } from '../data/users';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [shows, setShows] = useState(showsData);
  const [clubs, setClubs] = useState(clubsData);
  const [user, setUser] = useState(userData);
  const [reminders, setReminders] = useState(userData.reminders || []);

  const updateShowProgress = (showId, newWatched) => {
    setShows(prev =>
      prev.map(s => {
        if (s.id === showId) {
          const watchedEpisodes = Math.min(Math.max(0, newWatched), s.episodes);
          let status = s.status;
          if (watchedEpisodes === s.episodes) status = 'completed';
          else if (watchedEpisodes > 0 && status === 'plan-to-watch') status = 'watching';
          return { ...s, watchedEpisodes, status };
        }
        return s;
      })
    );
  };

  const updateShowStatus = (showId, status) => {
    setShows(prev => prev.map(s => (s.id === showId ? { ...s, status } : s)));
  };

  const addReview = (showId, review) => {
    setShows(prev =>
      prev.map(s => (s.id === showId ? { ...s, reviews: [...s.reviews, review] } : s))
    );
  };

  const addReminder = (reminder) => {
    setReminders(prev => [...prev, reminder]);
  };

  const removeReminder = (index) => {
    setReminders(prev => prev.filter((_, i) => i !== index));
  };

  const joinClub = (clubId) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId && !c.members.includes(user.username)
          ? { ...c, members: [...c.members, user.username] }
          : c
      )
    );
    setUser(prev => ({ ...prev, clubs: [...(prev.clubs || []), clubId] }));
  };

  const leaveClub = (clubId) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId
          ? { ...c, members: c.members.filter(m => m !== user.username) }
          : c
      )
    );
    setUser(prev => ({ ...prev, clubs: (prev.clubs || []).filter(id => id !== clubId) }));
  };

  const addDiscussion = (clubId, discussion) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId
          ? { ...c, discussions: [discussion, ...c.discussions] }
          : c
      )
    );
  };

  const addReply = (clubId, discussionId, reply) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId
          ? {
              ...c,
              discussions: c.discussions.map(d =>
                d.id === discussionId
                  ? { ...d, replies: [...d.replies, reply] }
                  : d
              )
            }
          : c
      )
    );
  };

  const votePoll = (clubId, pollId, optionIndex) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId
          ? {
              ...c,
              polls: c.polls.map(p =>
                p.id === pollId
                  ? {
                      ...p,
                      totalVotes: p.totalVotes + 1,
                      options: p.options.map((opt, i) =>
                        i === optionIndex ? { ...opt, votes: opt.votes + 1 } : opt
                      )
                    }
                  : p
              )
            }
          : c
      )
    );
  };

  const addPoll = (clubId, poll) => {
    setClubs(prev =>
      prev.map(c =>
        c.id === clubId ? { ...c, polls: [...c.polls, poll] } : c
      )
    );
  };

  return (
    <AppContext.Provider
      value={{
        shows, clubs, user, reminders,
        updateShowProgress, updateShowStatus, addReview,
        addReminder, removeReminder,
        joinClub, leaveClub, addDiscussion, addReply,
        votePoll, addPoll,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
