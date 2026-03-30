import { Link, useLocation } from "react-router-dom";
import { useZenMode } from "../context/ZenModeContext";
import ReadingSettings from "./ReadingSettings";

export default function Header() {
  const location = useLocation();
  const isCoursePage = location.pathname.startsWith("/courses/");
  const { zenMode, toggleZenMode, showSettings, setShowSettings, themeColors } = useZenMode();

  if (zenMode) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 opacity-0 hover:opacity-100 transition-opacity duration-300">
        <div
          className="backdrop-blur border-b h-12 flex items-center justify-between px-4"
          style={{ backgroundColor: themeColors.bg + "e6", borderColor: themeColors.border }}
        >
          <span className="text-sm font-medium" style={{ color: themeColors.textSecondary }}>
            ByteByteGo
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer"
              style={{ color: themeColors.textSecondary, backgroundColor: themeColors.border }}
              title="Reading settings"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              Theme
            </button>
            <button
              onClick={toggleZenMode}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-full transition-colors cursor-pointer"
              style={{ color: themeColors.textSecondary, backgroundColor: themeColors.border }}
              title="Exit Zen Mode (Esc)"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Exit Zen
            </button>
          </div>
        </div>
        <ReadingSettings />
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 no-underline">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="6" fill="#48bb78" />
            <text x="6" y="23" fill="white" fontSize="18" fontWeight="bold" fontFamily="sans-serif">B</text>
          </svg>
          <span className="text-xl font-bold text-gray-900">ByteByteGo</span>
        </Link>

        <div className="flex items-center gap-4">
          {isCoursePage && (
            <>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                title="Reading theme"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </button>
              <button
                onClick={toggleZenMode}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                title="Zen Mode - fullscreen distraction-free reading"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                Zen
              </button>
              <Link
                to="/"
                className="text-sm font-medium text-gray-600 hover:text-gray-900 no-underline"
              >
                My Courses
              </Link>
            </>
          )}
          <Link
            to="/"
            className="text-sm font-medium text-gray-600 hover:text-gray-900 no-underline"
          >
            Visual Dev Guides
          </Link>
          <div className="w-9 h-9 rounded-full bg-brand text-white flex items-center justify-center text-sm font-bold cursor-pointer">
            B
          </div>
        </div>
      </div>
      <ReadingSettings />
    </header>
  );
}
