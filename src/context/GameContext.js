import React, { createContext, useState } from 'react';

export const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [score, setScore] = useState(0);
  const [themeMode, setThemeMode] = useState('system'); 
  const [buttonColor, setButtonColor] = useState('#3b82f6'); 
  
  const [stats, setStats] = useState({
    taps: 0,
    doubleTaps: 0,
    longPresses: 0,
    dragged: false,
    swipeRight: false,
    swipeLeft: false,
    pinched: false,
  });

  const addScore = (points) => setScore((prev) => prev + points);

  const updateStat = (action) => {
    setStats((prev) => ({
      ...prev,
      [action]: typeof prev[action] === 'boolean' ? true : prev[action] + 1,
    }));
  };

  const resetGame = () => {
    setScore(0);
    setStats({ taps: 0, doubleTaps: 0, longPresses: 0, dragged: false, swipeRight: false, swipeLeft: false, pinched: false });
  };

  return (
    <GameContext.Provider value={{ 
      score, addScore, stats, updateStat, resetGame, 
      themeMode, setThemeMode, buttonColor, setButtonColor 
    }}>
      {children}
    </GameContext.Provider>
  );
};