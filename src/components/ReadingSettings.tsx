import { useZenMode, READING_THEMES, type ReadingTheme } from "../context/ZenModeContext";

const THEME_KEYS = Object.keys(READING_THEMES) as ReadingTheme[];

export default function ReadingSettings() {
  const { showSettings, setShowSettings, readingTheme, setReadingTheme } = useZenMode();

  if (!showSettings) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-[60]"
        onClick={() => setShowSettings(false)}
      />
      <div className="fixed top-14 right-4 z-[70] bg-white rounded-xl shadow-2xl border border-gray-200 p-4 w-72">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-semibold text-gray-800">Reading Theme</span>
          <button
            onClick={() => setShowSettings(false)}
            className="text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {THEME_KEYS.map((key) => {
            const theme = READING_THEMES[key];
            const isActive = readingTheme === key;
            return (
              <button
                key={key}
                onClick={() => setReadingTheme(key)}
                className={`
                  flex flex-col items-center gap-1.5 p-2 rounded-lg border-2 transition-all cursor-pointer
                  ${isActive ? "border-[#48bb78] shadow-sm" : "border-transparent hover:border-gray-200"}
                `}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-xs font-medium"
                  style={{ backgroundColor: theme.bg, color: theme.text, borderColor: theme.border }}
                >
                  Aa
                </div>
                <span className="text-[10px] font-medium text-gray-600">{theme.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
