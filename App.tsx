
import React, { useState, useCallback } from 'react';
import { GameState, Coordinates, GeoCache, GroundingChunk } from './types';
import { generateGeoCache } from './services/geminiService';
import { getDistance } from './utils/geolocation';
import GameStartScreen from './components/GameStartScreen';
import GamePlayScreen from './components/GamePlayScreen';
import GameFoundScreen from './components/GameFoundScreen';
import LoadingSpinner from './components/LoadingSpinner';

const WIN_DISTANCE_METERS = 25;

function App() {
  const [gameState, setGameState] = useState<GameState>('start');
  const [geoCache, setGeoCache] = useState<GeoCache | null>(null);
  const [groundingChunks, setGroundingChunks] = useState<GroundingChunk[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [distance, setDistance] = useState<number | null>(null);

  const handleError = (message: string) => {
    setErrorMessage(message);
    setGameState('error');
  };

  const createGame = useCallback(async (location: Coordinates) => {
    setGameState('generating');
    try {
      const result = await generateGeoCache(location);
      if (result && result.geoCache) {
        setGeoCache(result.geoCache);
        setGroundingChunks(result.groundingChunks);
        setGameState('playing');
        setErrorMessage(null);
      } else {
        handleError("Failed to generate a quest. The AI might be stumped! Please try again.");
      }
    } catch (error) {
      console.error(error);
      handleError("An error occurred while creating your adventure. Please check the console and try again.");
    }
  }, []);

  const requestLocationAndCreateGame = () => {
    setGameState('requesting_location');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const userLocation = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        createGame(userLocation);
      },
      (error) => {
        handleError(`Could not get your location. Please enable location services. Error: ${error.message}`);
      }
    );
  };
  
  const handleStartGame = () => {
    requestLocationAndCreateGame();
  };

  const handleCheckLocation = () => {
    if (!geoCache) return;
    setDistance(null);
    setGameState('checking');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLocation: Coordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        };
        const dist = getDistance(currentLocation, geoCache.targetLocation);
        setDistance(dist);

        if (dist <= WIN_DISTANCE_METERS) {
          setGameState('found');
        } else {
          setTimeout(() => {
            setGameState('playing');
          }, 2000); // Show distance feedback for 2 seconds
        }
      },
      (error) => {
        handleError(`Could not get your location. Error: ${error.message}`);
      }
    );
  };

  const handlePlayAgain = () => {
    setGameState('start');
    setGeoCache(null);
    setGroundingChunks([]);
    setErrorMessage(null);
    setDistance(null);
  };

  const renderContent = () => {
    if (errorMessage) {
      return (
        <div className="text-center p-8 bg-red-100 border border-red-400 text-red-700 rounded-lg">
          <h2 className="text-2xl mb-4">An Error Occurred</h2>
          <p>{errorMessage}</p>
          <button onClick={handlePlayAgain} className="mt-6 bg-[#283618] text-white py-2 px-6 rounded-full hover:bg-opacity-80 transition-colors">
            Try Again
          </button>
        </div>
      );
    }

    switch (gameState) {
      case 'start':
        return <GameStartScreen onStart={handleStartGame} />;
      case 'requesting_location':
        return <LoadingSpinner message="Accessing your location..." />;
      case 'generating':
        return <LoadingSpinner message="AI is crafting your adventure..." />;
      case 'playing':
      case 'checking':
        return geoCache ? (
          <GamePlayScreen
            geoCache={geoCache}
            onCheckLocation={handleCheckLocation}
            isChecking={gameState === 'checking'}
            distance={distance}
            groundingChunks={groundingChunks}
            winDistance={WIN_DISTANCE_METERS}
          />
        ) : null;
      case 'found':
        return geoCache ? <GameFoundScreen geoCacheName={geoCache.name} onPlayAgain={handlePlayAgain} /> : null;
      default:
        return <GameStartScreen onStart={handleStartGame} />;
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4">
      <main className="w-full max-w-2xl mx-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
