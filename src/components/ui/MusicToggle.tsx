"use client";

import { useLanguage } from "@/context/useLanguage";
import { useMusic } from "@/context/useMusic";

export default function MusicToggle() {
  const { language } = useLanguage();
  const { volume, togglePlay, setVolume, isMuted } = useMusic();

  const isMk = language === "mk";

  return (
    <div className="group relative flex h-8 sm:h-9 shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border border-foreground/30 bg-background/80 px-2 sm:px-3 backdrop-blur-md font-mono text-[length:var(--text-label)] transition-all duration-300 hover:border-foreground/60 shadow-sm">
      {/* Play / Pause / Mute Toggle Button */}
      <button
        type="button"
        onClick={togglePlay}
        aria-pressed={!isMuted}
        aria-label={
          isMuted
            ? isMk
              ? "Пушти позадинска музика"
              : "Play background music"
            : isMk
              ? "Исклучи звук"
              : "Mute background music"
        }
        title={
          isMuted
            ? isMk
              ? "Пушти музика"
              : "Play music"
            : isMk
              ? "Исклучи звук"
              : "Mute music"
        }
        className="flex size-6 shrink-0 items-center justify-center rounded-full text-foreground/90 transition-colors hover:text-accent focus:outline-none cursor-pointer"
      >
        {!isMuted ? (
          <div className="flex h-3.5 w-3.5 items-end justify-center gap-[2px]">
            <span
              className="w-[2.5px] animate-[bounce_0.8s_infinite] bg-accent h-full"
              style={{ animationDelay: "0ms" }}
            />
            <span
              className="w-[2.5px] animate-[bounce_0.8s_infinite] bg-accent h-2/3"
              style={{ animationDelay: "150ms" }}
            />
            <span
              className="w-[2.5px] animate-[bounce_0.8s_infinite] bg-accent h-4/5"
              style={{ animationDelay: "300ms" }}
            />
          </div>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0 text-foreground/60"
          >
            <path d="M11 5L6 9H2v6h4l5 4V5z" />
            <line x1="23" y1="9" x2="17" y2="15" />
            <line x1="17" y1="9" x2="23" y2="15" />
          </svg>
        )}
      </button>

      {/* Draggable Volume Slider (visible on sm: screens and up) */}
      <div className="hidden sm:flex items-center gap-2">
        <label htmlFor="bg-music-volume-slider" className="sr-only">
          {isMk ? "Јачина на звук" : "Volume level"}
        </label>
        <input
          id="bg-music-volume-slider"
          type="range"
          min="0"
          max="100"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          aria-valuenow={volume}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={isMk ? "Прилагоди јачина на звук" : "Adjust volume"}
          className="w-14 sm:w-20 cursor-pointer accent-accent h-1.5 rounded-lg bg-foreground/20 appearance-none focus:outline-none focus:ring-1 focus:ring-accent"
        />

        {/* Subtle Visual Indication of Volume Level */}
        <span className="min-w-[2.2rem] text-right font-mono text-[10px] sm:text-xs font-semibold tabular-nums text-foreground/80">
          {isMuted ? "0%" : `${volume}%`}
        </span>
      </div>
    </div>
  );
}
