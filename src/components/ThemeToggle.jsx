export default function ThemeToggle({ isDarkMode, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="absolute top-4 right-4 rounded-full bg-slate-200 p-3 text-sm font-semibold text-slate-800 shadow-md transition duration-300 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
      aria-label="Toggle Dark Mode"
    >
      {isDarkMode ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
