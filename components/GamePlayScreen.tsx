
import React from 'react';
import { GeoCache, GroundingChunk } from '../types';

interface GamePlayScreenProps {
  geoCache: GeoCache;
  onCheckLocation: () => void;
  isChecking: boolean;
  distance: number | null;
  groundingChunks: GroundingChunk[];
  winDistance: number;
}

const PinIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 inline-block" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
    </svg>
);

const GamePlayScreen: React.FC<GamePlayScreenProps> = ({ geoCache, onCheckLocation, isChecking, distance, groundingChunks, winDistance }) => {
  const getDistanceMessage = () => {
    if (distance === null) return "Let's see where you are...";
    if (distance > 500) return `You're over 500 meters away. Keep exploring!`;
    if (distance > 100) return `You're about ${Math.round(distance)} meters away. Getting warmer!`;
    if (distance > winDistance) return `So close! Just ${Math.round(distance)} meters to go!`;
    return `You're within the discovery zone!`;
  };
  
  return (
    <div className="p-6 md:p-8 rounded-2xl bg-[#fdfaf2]/80 shadow-lg backdrop-blur-sm border border-[#3a2e24]/10 animate-fade-in">
      <h1 className="text-4xl md:text-5xl font-bold text-center text-[#3a2e24] break-words">{geoCache.name}</h1>
      
      <div className="mt-6 p-4 bg-[#fef6e4] rounded-lg border-2 border-dashed border-[#d4c5a3]">
        <h2 className="text-xl font-semibold text-[#283618]">The Legend</h2>
        <p className="mt-2 text-gray-700 italic">"{geoCache.story}"</p>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold text-[#283618]">Your Clues</h2>
        <ul className="mt-2 space-y-3">
          {geoCache.clues.map((clue, index) => (
            <li key={index} className="flex items-start p-3 bg-white/50 rounded-lg shadow-sm">
              <span className="text-2xl font-bold text-[#f5b505] mr-3">{index + 1}</span>
              <p className="text-gray-800 self-center">{clue}</p>
            </li>
          ))}
        </ul>
      </div>

      {groundingChunks.length > 0 && (
          <div className="mt-6">
              <h3 className="text-lg font-semibold text-[#283618]">Helpful Locations</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                  {groundingChunks.map((chunk, index) => (
                      <a href={chunk.maps.uri} key={index} target="_blank" rel="noopener noreferrer" className="text-sm bg-[#eaddc7] text-[#3a2e24] py-1 px-3 rounded-full hover:bg-[#d4c5a3] transition-colors flex items-center">
                          <PinIcon />
                          {chunk.maps.title}
                      </a>
                  ))}
              </div>
          </div>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={onCheckLocation}
          disabled={isChecking}
          className="bg-[#283618] text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 shadow-md disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          {isChecking ? 'Checking...' : 'I\'ve Arrived!'}
        </button>

        {isChecking && distance !== null && (
          <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 text-yellow-800 rounded-lg animate-fade-in">
            <p className="font-medium">{getDistanceMessage()}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GamePlayScreen;
