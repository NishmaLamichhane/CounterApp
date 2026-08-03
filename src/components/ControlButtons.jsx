export default function ControlButtons({ onIncrease, onDecrease, onReset }) {
  return (
    <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
      <button
        onClick={onDecrease}
        className="flex-1 rounded-xl bg-rose-500 px-4 py-3 font-bold text-white shadow-lg shadow-rose-500/30 transition duration-300 hover:scale-105 hover:bg-rose-600 dark:bg-rose-600 dark:shadow-none dark:hover:bg-rose-700"
      >
        ➖ Decrease
      </button>

      <button
        onClick={onReset}
        className="flex-1 rounded-xl bg-gray-700 px-4 py-3 font-bold text-white shadow-lg shadow-gray-700/30 transition duration-300 hover:scale-105 hover:bg-gray-800 dark:bg-slate-700 dark:shadow-none dark:hover:bg-slate-600"
      >
        🔄 Reset
      </button>

      <button
        onClick={onIncrease}
        className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-bold text-white shadow-lg shadow-indigo-600/30 transition duration-300 hover:scale-105 hover:bg-indigo-700 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-600"
      >
        ➕ Increase
      </button>
    </div>
  );
}