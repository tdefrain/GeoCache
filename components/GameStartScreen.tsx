
import React from 'react';

interface GameStartScreenProps {
  onStart: () => void;
}

const CompassIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mx-auto text-[#f5b505]" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 6a.75.75 0 0 0-1.5 0v6.34l-1.6-1.6a.75.75 0 1 0-1.06 1.06l2.87 2.87a.75.75 0 0 0 1.06 0l2.87-2.87a.75.75 0 1 0-1.06-1.06l-1.6 1.6V6Z" clipRule="evenodd" />
     <path d="m13.06 9.94 4.34-4.34a.75.75 0 1 0-1.06-1.06l-4.34 4.34 1.06 1.06ZM8.06 15.94l-4.34 4.34a.75.75 0 1 0 1.06 1.06l4.34-4.34-1.06-1.06Z" />
     <path fillRule="evenodd" d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-2.25a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5Z" clipRule="evenodd" />
  </svg>
);


const GameStartScreen: React.FC<GameStartScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center p-8 rounded-2xl bg-[#fdfaf2]/80 shadow-lg backdrop-blur-sm border border-[#3a2e24]/10">
      <CompassIcon />
      <h1 className="text-5xl md:text-6xl font-bold text-[#3a2e24] mt-4">GeoQuest AI</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-md mx-auto">
        Uncover hidden treasures in your own neighborhood! Let our AI game master create a unique geocaching adventure just for you.
      </p>
      <button
        onClick={onStart}
        className="mt-8 bg-[#283618] text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md"
      >
        Begin Your Quest
      </button>
    </div>
  );
};

export default GameStartScreen;
