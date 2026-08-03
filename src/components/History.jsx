export default function History({ history }) {
  if (history.length === 0) return null;

  return (
    <div className="mt-10 max-h-48 overflow-y-auto rounded-2xl bg-gray-50/50 p-5 text-left shadow-inner dark:bg-slate-800/50">
      <h3 className="mb-3 text-sm font-bold tracking-wide text-gray-500 uppercase dark:text-gray-400">
        Action History (Last 10)
      </h3>
      <ul className="space-y-2">
        {history.map((entry, idx) => (
          <li
            key={idx}
            className="flex items-center justify-between rounded-lg bg-white px-3 py-2 text-sm shadow-sm dark:bg-slate-700/50"
          >
            <span className="font-medium text-gray-700 dark:text-gray-300">
              {entry.action}
            </span>
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500">
              {entry.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
