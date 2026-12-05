import React, { useEffect, useRef, useState, useCallback } from "react";
import { MusicContext } from "./MusicContext";

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
      PlayerState: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
        UNSTARTED: number;
      };
    };
  }
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  getVolume: () => number;
  mute: () => void;
  unMute: () => void;
}

const YOUTUBE_VIDEO_ID = "SEQOAn9RN7M";

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("webnex_music_playing");
      return saved === "true"; // Defaults to false on first visit (no autoplay)
    }
    return false;
  });

  const [volume, setVolumeState] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("webnex_music_volume");
      if (saved !== null) {
        const parsed = parseInt(saved, 10);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
          return parsed;
        }
      }
    }
    return 50; // Default 50% on first visit
  });

  const [prevVolume, setPrevVolume] = useState<number>(50);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const isReadyRef = useRef<boolean>(false);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const volumeRef = useRef<number>(volume);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    volumeRef.current = volume;
  }, [volume]);

  // Send postMessage command to YouTube iframe as immediate backup
  const sendIframeCommand = useCallback((func: string, args: (string | number)[] = []) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func,
            args,
          }),
          "*"
        );
      } catch (e) {
        console.warn("YouTube iframe postMessage error:", e);
      }
    }
  }, []);

  // Update YouTube volume and play state
  const syncPlayerState = useCallback((playing: boolean, vol: number) => {
    sendIframeCommand("setVolume", [vol]);
    if (vol === 0) {
      sendIframeCommand("pauseVideo", []);
    } else if (playing) {
      sendIframeCommand("playVideo", []);
    } else {
      sendIframeCommand("pauseVideo", []);
    }

    if (playerRef.current && isReadyRef.current) {
      try {
        playerRef.current.setVolume(vol);
        if (vol === 0) {
          playerRef.current.pauseVideo();
        } else if (playing) {
          playerRef.current.playVideo();
        } else {
          playerRef.current.pauseVideo();
        }
      } catch (e) {
        console.warn("YouTube player API sync error:", e);
      }
    }
  }, [sendIframeCommand]);

  // Load YouTube Iframe API
  useEffect(() => {
    const initPlayer = () => {
      if (!window.YT || !window.YT.Player) return;
      if (playerRef.current) return;

      try {
        playerRef.current = new window.YT.Player("webnex-yt-bg-player", {
          events: {
            onReady: (event) => {
              isReadyRef.current = true;
              event.target.setVolume(volumeRef.current);
              if (isPlayingRef.current && volumeRef.current > 0) {
                event.target.playVideo();
              } else {
                event.target.pauseVideo();
              }
            },
            onStateChange: (event) => {
              if (window.YT && event.data === window.YT.PlayerState.ENDED) {
                event.target.playVideo(); // Loop playback
              }
            },
          },
        });
      } catch (e) {
        console.warn("Error instantiating YT Player:", e);
      }
    };

    if (typeof window !== "undefined") {
      if (window.YT && window.YT.Player) {
        initPlayer();
      } else {
        const prevOnReady = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => {
          if (prevOnReady) prevOnReady();
          initPlayer();
        };

        if (!document.getElementById("youtube-iframe-api-script")) {
          const tag = document.createElement("script");
          tag.id = "youtube-iframe-api-script";
          tag.src = "https://www.youtube.com/iframe_api";
          const firstScript = document.getElementsByTagName("script")[0];
          firstScript?.parentNode?.insertBefore(tag, firstScript);
        }
      }
    }
  }, []);

  // Sync player whenever isPlaying or volume changes
  useEffect(() => {
    syncPlayerState(isPlaying, volume);

    if (typeof window !== "undefined") {
      sessionStorage.setItem("webnex_music_playing", String(isPlaying));
      sessionStorage.setItem("webnex_music_volume", String(volume));
    }
  }, [isPlaying, volume, syncPlayerState]);

  const togglePlay = () => {
    if (isPlaying && volume > 0) {
      setIsPlaying(false);
    } else {
      if (volume === 0) {
        const restoreVol = prevVolume > 0 ? prevVolume : 50;
        setVolumeState(restoreVol);
      }
      setIsPlaying(true);
    }
  };

  const setVolume = (newVol: number) => {
    const clampedVol = Math.max(0, Math.min(100, newVol));
    setVolumeState(clampedVol);

    if (clampedVol > 0) {
      setPrevVolume(clampedVol);
      if (!isPlaying) {
        setIsPlaying(true);
      }
    }
  };

  const isMuted = !isPlaying || volume === 0;

  return (
    <MusicContext.Provider value={{ isPlaying, volume, togglePlay, setVolume, isMuted }}>
      {children}

      {/* Hidden YouTube Iframe Player for Track SEQOAn9RN7M */}
      <iframe
        ref={iframeRef}
        id="webnex-yt-bg-player"
        src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_VIDEO_ID}?enablejsapi=1&controls=0&disablekb=1&fs=0&modestbranding=1&rel=0&autoplay=0&loop=1&playlist=${YOUTUBE_VIDEO_ID}`}
        title="WEBNEX Background Music"
        aria-hidden="true"
        tabIndex={-1}
        className="fixed -top-[9999px] -left-[9999px] size-1 opacity-0 pointer-events-none z-[-1]"
        allow="autoplay"
      />
    </MusicContext.Provider>
  );
};
