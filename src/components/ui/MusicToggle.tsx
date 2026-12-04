"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/useLanguage";

// Modern premium agency ambient soundtrack audio URL (Royalty-free)
const AUDIO_TRACK_URL = "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=cyberpunk-2099-10701.mp3";

export default function MusicToggle() {
  const { language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const webAudioCtxRef = useRef<AudioContext | null>(null);
  const synthOscRef = useRef<GainNode | null>(null);

  // Web Audio ambient synth fallback to ensure smooth sound even if network audio is blocked/offline
  const startSynthFallback = () => {
    try {
      if (!webAudioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        webAudioCtxRef.current = new AudioCtx();
      }
      const ctx = webAudioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      if (synthOscRef.current) return;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.08, ctx.currentTime);
      masterGain.connect(ctx.destination);
      synthOscRef.current = masterGain;

      // Ambient warm synth chord (Fm9 ambient pad)
      const freqs = [174.61, 220.0, 261.63, 349.23, 440.0];
      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // LFO subtle modulation
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.2 + i * 0.1, ctx.currentTime);
        lfoGain.gain.setValueAtTime(2.0, ctx.currentTime);
        lfo.connect(osc.frequency);
        lfo.start();

        gain.gain.setValueAtTime(0.015, ctx.currentTime);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
      });
    } catch (e) {
      console.warn("Web Audio fallback init:", e);
    }
  };

  const stopSynthFallback = () => {
    if (synthOscRef.current && webAudioCtxRef.current) {
      try {
        synthOscRef.current.gain.setTargetAtTime(0, webAudioCtxRef.current.currentTime, 0.2);
        setTimeout(() => {
          synthOscRef.current = null;
        }, 300);
      } catch (e) {
        console.warn("Stop synth fallback:", e);
      }
    }
  };

  useEffect(() => {
    const audio = new Audio(AUDIO_TRACK_URL);
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      stopSynthFallback();
      if (webAudioCtxRef.current) {
        webAudioCtxRef.current.close();
      }
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!isPlaying) {
      setIsPlaying(true);
      if (audio) {
        audio.play().catch(() => {
          // If media URL is blocked or fails, use the Web Audio ambient synth fallback
          startSynthFallback();
        });
      } else {
        startSynthFallback();
      }
    } else {
      setIsPlaying(false);
      if (audio) {
        audio.pause();
      }
      stopSynthFallback();
    }
  };

  const labelText = isPlaying
    ? language === "mk"
      ? "МУЗИКА ВКЛ"
      : "MUSIC ON"
    : language === "mk"
      ? "МУЗИКА ИСКЛ"
      : "MUSIC OFF";

  return (
    <button
      type="button"
      onClick={toggleMusic}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? "Mute background music" : "Play background music"}
      title={isPlaying ? "Turn background music OFF" : "Turn background music ON"}
      className={`group relative inline-flex h-[2.75rem] items-center gap-2 rounded-full border px-3.5 transition-all duration-300 backdrop-blur-md font-mono text-[length:var(--text-label)] uppercase ${
        isPlaying
          ? "border-accent bg-accent/15 text-accent shadow-[0_0_15px_rgba(255,49,49,0.35)]"
          : "border-foreground/30 bg-background/80 text-foreground/80 hover:border-foreground hover:text-foreground"
      }`}
    >
      {/* Animated Equalizer Bars when playing / Muted icon when off */}
      <div className="flex h-3.5 w-3.5 items-end justify-center gap-0.5">
        {isPlaying ? (
          <>
            <span className="w-0.5 animate-[bounce_0.8s_infinite] bg-accent h-full" style={{ animationDelay: "0ms" }} />
            <span className="w-0.5 animate-[bounce_0.8s_infinite] bg-accent h-2/3" style={{ animationDelay: "150ms" }} />
            <span className="w-0.5 animate-[bounce_0.8s_infinite] bg-accent h-4/5" style={{ animationDelay: "300ms" }} />
          </>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-3.5 shrink-0 opacity-70">
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </div>

      <span className="tracking-widest font-semibold">{labelText}</span>
    </button>
  );
}
