import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/useTheme";
import { useLanguage } from "@/context/useLanguage";

export const ThemeToggle: React.FC<{ className?: string }> = ({ className }) => {
  const { theme, toggleTheme } = useTheme();
  const { language } = useLanguage();

  const isDark = theme === "dark";
  const label = isDark
    ? language === "mk"
      ? "Префрли на Светол режим"
      : "Switch to Light Mode"
    : language === "mk"
      ? "Префрли на Темен режим"
      : "Switch to Dark Mode";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={`relative flex h-8 sm:h-9 shrink-0 items-center justify-center rounded-full border border-foreground/30 bg-background/80 px-2 sm:px-2.5 backdrop-blur-md text-foreground transition-all duration-300 hover:border-foreground/60 hover:text-accent focus:outline-none cursor-pointer shadow-sm ${
        className ?? ""
      }`}
    >
      <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-wider">
        {isDark ? (
          <>
            <Sun className="size-3.5 sm:size-4 text-amber-400 transition-transform duration-300 hover:rotate-45" />
            <span className="hidden sm:inline">{language === "mk" ? "СВЕТОЛ" : "LIGHT"}</span>
          </>
        ) : (
          <>
            <Moon className="size-3.5 sm:size-4 text-indigo-400 transition-transform duration-300 hover:-rotate-12" />
            <span className="hidden sm:inline">{language === "mk" ? "ТЕМЕН" : "DARK"}</span>
          </>
        )}
      </div>
    </button>
  );
};

export default ThemeToggle;
