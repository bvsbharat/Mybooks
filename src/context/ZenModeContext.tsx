import { createContext, useContext, useState, useCallback, useEffect } from "react";

export type ReadingTheme = "default" | "sepia" | "warm" | "mint" | "dusk" | "dark";

interface ThemeColors {
  bg: string;
  text: string;
  textSecondary: string;
  heading: string;
  border: string;
  codeBg: string;
  label: string;
}

export const READING_THEMES: Record<ReadingTheme, ThemeColors> = {
  default: {
    bg: "#ffffff",
    text: "#2d3748",
    textSecondary: "#4a5568",
    heading: "#1a202c",
    border: "#e2e8f0",
    codeBg: "#f7fafc",
    label: "Default",
  },
  sepia: {
    bg: "#fff5d7",
    text: "#5b4636",
    textSecondary: "#6d5a4a",
    heading: "#3e2c1c",
    border: "#e8d5b0",
    codeBg: "#f5e6c8",
    label: "Sepia",
  },
  warm: {
    bg: "#fdf2e9",
    text: "#4a3728",
    textSecondary: "#5d4a3a",
    heading: "#2c1810",
    border: "#e8cdb5",
    codeBg: "#f5e1cc",
    label: "Warm",
  },
  mint: {
    bg: "#f0faf5",
    text: "#2d4a3e",
    textSecondary: "#3d5a4e",
    heading: "#1a3028",
    border: "#c6e8d6",
    codeBg: "#e0f5eb",
    label: "Mint",
  },
  dusk: {
    bg: "#e8e6f0",
    text: "#3b3654",
    textSecondary: "#4d4866",
    heading: "#2a2540",
    border: "#c8c4d8",
    codeBg: "#d8d5e5",
    label: "Dusk",
  },
  dark: {
    bg: "#1a1a2e",
    text: "#c8c8d8",
    textSecondary: "#a0a0b8",
    heading: "#e8e8f0",
    border: "#2d2d44",
    codeBg: "#16162a",
    label: "Dark",
  },
};

interface ZenModeContextType {
  zenMode: boolean;
  toggleZenMode: () => void;
  readingTheme: ReadingTheme;
  setReadingTheme: (theme: ReadingTheme) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
  themeColors: ThemeColors;
}

const ZenModeContext = createContext<ZenModeContextType>({
  zenMode: false,
  toggleZenMode: () => {},
  readingTheme: "default",
  setReadingTheme: () => {},
  showSettings: false,
  setShowSettings: () => {},
  themeColors: READING_THEMES.default,
});

export function ZenModeProvider({ children }: { children: React.ReactNode }) {
  const [zenMode, setZenMode] = useState(false);
  const [readingTheme, setReadingThemeState] = useState<ReadingTheme>(() => {
    return (localStorage.getItem("readingTheme") as ReadingTheme) || "default";
  });
  const [showSettings, setShowSettings] = useState(false);

  const setReadingTheme = useCallback((theme: ReadingTheme) => {
    setReadingThemeState(theme);
    localStorage.setItem("readingTheme", theme);
  }, []);

  const toggleZenMode = useCallback(() => {
    setZenMode((z) => {
      const next = !z;
      if (next) {
        document.documentElement.requestFullscreen?.().catch(() => {});
      } else {
        if (document.fullscreenElement) {
          document.exitFullscreen?.().catch(() => {});
        }
      }
      return next;
    });
  }, []);

  // Exit zen mode when user exits fullscreen via browser (F11 or Esc on fullscreen)
  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && zenMode) {
        setZenMode(false);
      }
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, [zenMode]);

  return (
    <ZenModeContext.Provider
      value={{
        zenMode,
        toggleZenMode,
        readingTheme,
        setReadingTheme,
        showSettings,
        setShowSettings,
        themeColors: READING_THEMES[readingTheme],
      }}
    >
      {children}
    </ZenModeContext.Provider>
  );
}

export function useZenMode() {
  return useContext(ZenModeContext);
}
