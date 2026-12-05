import { createContext } from "react";

export interface MusicContextType {
  isPlaying: boolean;
  volume: number; // 0 to 100
  togglePlay: () => void;
  setVolume: (vol: number) => void;
  isMuted: boolean;
}

export const MusicContext = createContext<MusicContextType | null>(null);
