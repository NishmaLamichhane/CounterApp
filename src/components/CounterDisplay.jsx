export default function CounterDisplay({ count }) {
  let achievementMsg = null;
  if (count > 0 && count % 100 === 0) {
    achievementMsg = `🔥 Legendary! You reached ${count}!`;
  } else if (count > 0 && count % 50 === 0) {
    achievementMsg = `🚀 Amazing job hitting ${count}!`;
  } else if (count > 0 && count % 10 === 0) {
    achievementMsg = `🎉 Milestone: ${count}!`;
  }

  return (
    <div className="my-6 text-center">
      <p className="text-sm font-semibold tracking-widest text-gray-400 uppercase dark:text-gray-500">
        Current Count
      </p>

      <h2 className="mt-2 text-7xl font-black tracking-tight text-indigo-600 dark:text-indigo-400">
        {count}
      </h2>

      <div className="mt-6 h-10 flex items-center justify-center">
        {achievementMsg && (
          <div className="animate-bounce rounded-full bg-gradient-to-r from-emerald-100 to-teal-100 px-6 py-2 text-sm font-bold text-teal-800 shadow-sm dark:from-emerald-900/40 dark:to-teal-900/40 dark:text-teal-300">
            {achievementMsg}
          </div>
        )}
      </div>
    </div>
  );
}