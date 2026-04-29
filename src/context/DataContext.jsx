import React, { createContext, useState } from 'react';

export const DataContext = createContext();

export const DataProvider = ({ children }) => {
  const [ideas, setIdeas] = useState([
    { id: 1, title: 'Day in the life vlog', content: 'Morning routine, making coffee, editing session, then gym.', platform: 'youtube', status: 'brainstorm', date: '' },
    { id: 2, title: 'New transitions tutorial', content: 'Hook: "Stop doing your transitions like this!"', platform: 'tiktok', status: 'scripting', date: '2026-04-12' },
    { id: 3, title: 'Desk setup tour 2026', content: 'Showcase the new monitors and RGB lighting. Link products in bio.', platform: 'youtube', status: 'ready', date: '2026-04-15' },
    { id: 4, title: 'My editing hotkeys', content: 'Carousel post showing my top 5 Premiere Pro hotkeys.', platform: 'instagram', status: 'scripting', date: '' }
  ]);

  const [creatorProfile, setCreatorProfile] = useState(null);

  return (
    <DataContext.Provider value={{ ideas, setIdeas, creatorProfile, setCreatorProfile }}>
      {children}
    </DataContext.Provider>
  );
};
