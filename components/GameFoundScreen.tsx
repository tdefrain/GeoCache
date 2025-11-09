
import React from 'react';

interface GameFoundScreenProps {
  geoCacheName: string;
  onPlayAgain: () => void;
}

const TreasureIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto text-[#f5b505]" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.25 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM2.25 19.125a7.125 7.125 0 0 1 14.25 0v.003l-3.115-2.076a3.75 3.75 0 0 0-4.02 0L2.25 19.128v-.003ZM18.75 8.625a5.625 5.625 0 1 0 0-11.25 5.625 5.625 0 0 0 0 11.25Z" />
        <path d="M17.25 19.125a7.125 7.125 0 0 1 1.5 0v.003l-3.115-2.076a3.75 3.75 0 0 0-4.02 0l1.242 1.243a.75.75 0 0 0 1.06 0l2.333-2.333V19.125Z" />
    </svg>
);


const GameFoundScreen: React.FC<GameFoundScreenProps> = ({ geoCacheName, onPlayAgain }) => {
  return (
    <div className="text-center p-8 rounded-2xl bg-[#fdfaf2]/80 shadow-lg backdrop-blur-sm border border-[#3a2e24]/10 animate-fade-in">
      <TreasureIcon />
      <h1 className="text-4xl md:text-5xl font-bold text-[#283618] mt-4">Congratulations!</h1>
      <p className="mt-4 text-lg text-gray-700 max-w-md mx-auto">
        You've successfully discovered the legendary treasure of <span className="font-semibold text-[#3a2e24]">{geoCacheName}</span>. Your adventurous spirit has paid off!
      </p>
      <button
        onClick={onPlayAgain}
        className="mt-8 bg-[#f5b505] text-[#3a2e24] font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md"
      >
        Start a New Quest
      </button>
    </div>
  );
};

export default GameFoundScreen;
