
export type GameState = 'start' | 'requesting_location' | 'generating' | 'playing' | 'checking' | 'found' | 'error';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface GeoCache {
  name: string;
  story: string;
  clues: string[];
  targetLocation: Coordinates;
}

export interface GroundingChunk {
  maps: {
    uri: string;
    title: string;
  };
}
