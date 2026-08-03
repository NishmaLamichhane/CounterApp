export default function StepSelector({ step, onStepChange }) {
  const steps = [1, 5, 10];
  return (
    <div className="my-6 flex items-center justify-center gap-3">
      <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">Step:</span>
      <div className="flex gap-2 rounded-lg bg-gray-100 p-1 dark:bg-slate-800">
        {steps.map((s) => (
          <button
            key={s}
            onClick={() => onStepChange(s)}
            className={`rounded-md px-4 py-1 text-sm font-bold transition duration-300 ${
              step === s
                ? "bg-white text-indigo-600 shadow-sm dark:bg-indigo-600 dark:text-white"
                : "text-gray-500 hover:bg-gray-200 dark:text-gray-400 dark:hover:bg-slate-700"
            }`}
          >
            +{s}
          </button>
        ))}
      </div>
    </div>
  );
}
