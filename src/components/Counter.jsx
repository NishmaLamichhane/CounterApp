import { useState, useEffect, useCallback } from "react";
import ThemeToggle from "./ThemeToggle";
import StepSelector from "./StepSelector";
import CounterDisplay from "./CounterDisplay";
import ControlButtons from "./ControlButtons";
import History from "./History";

function Counter() {
    const [count, setCount] = useState(() => {
        const saved = localStorage.getItem("counter_count");
        return saved !== null ? JSON.parse(saved) : 0;
    });

    const [step, setStep] = useState(() => {
        const saved = localStorage.getItem("counter_step");
        return saved !== null ? JSON.parse(saved) : 1;
    });

    const [history, setHistory] = useState(() => {
        const saved = localStorage.getItem("counter_history");
        return saved !== null ? JSON.parse(saved) : [];
    });

    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem("counter_theme");
        return saved !== null ? JSON.parse(saved) : false;
    });

    const [error, setError] = useState("");

    useEffect(() => {
        localStorage.setItem("counter_count", JSON.stringify(count));
        localStorage.setItem("counter_step", JSON.stringify(step));
        localStorage.setItem("counter_history", JSON.stringify(history));
        localStorage.setItem("counter_theme", JSON.stringify(isDarkMode));
    }, [count, step, history, isDarkMode]);

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDarkMode]);

    const addHistoryEntry = useCallback((action) => {
        const time = new Date().toLocaleTimeString();
        setHistory((prev) => [{ action, time }, ...prev].slice(0, 10));
    }, []);

    const increase = useCallback(() => {
        setError("");
        setCount((prev) => prev + step);
        addHistoryEntry(`Increased by ${step}`);
    }, [step, addHistoryEntry]);

    const decrease = useCallback(() => {
        if (count - step < 0) {
            setError("Cannot get negative numbers");
            return;
        }
        setError("");
        setCount(count - step);
        addHistoryEntry(`Decreased by ${step}`);
    }, [count, step, addHistoryEntry]);

    const reset = useCallback(() => {
        setError("");
        setCount(0);
        addHistoryEntry("Reset to 0");
    }, [addHistoryEntry]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Prevent shortcut if user is typing in an input (not relevant here but good practice)
            if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

            if (e.key === "ArrowUp") {
                e.preventDefault();
                increase();
            } else if (e.key === "ArrowDown") {
                e.preventDefault();
                decrease();
            } else if (e.key === " ") {
                e.preventDefault();
                reset();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [increase, decrease, reset]);

    return (
        <div className={`relative flex min-h-screen items-center justify-center p-4 transition-colors duration-500 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-50'}`}>

            {/* Decorative Background Blob */}
            <div className={`absolute -top-40 -left-40 h-96 w-96 rounded-full mix-blend-multiply blur-3xl opacity-30 ${isDarkMode ? 'bg-indigo-900' : 'bg-blue-200'}`}></div>
            <div className={`absolute -bottom-40 -right-40 h-96 w-96 rounded-full mix-blend-multiply blur-3xl opacity-30 ${isDarkMode ? 'bg-emerald-900' : 'bg-teal-200'}`}></div>

            <ThemeToggle isDarkMode={isDarkMode} onToggle={() => setIsDarkMode((prev) => !prev)} />

            <div className="relative z-10 w-full max-w-md rounded-[2.5rem] bg-white p-8 shadow-2xl transition-colors duration-500 dark:bg-slate-900 dark:shadow-indigo-900/20 sm:p-10">

                <h1 className="text-center text-4xl font-black tracking-tight text-slate-800 dark:text-slate-100">
                    Counter App
                </h1>

                <StepSelector step={step} onStepChange={setStep} />

                <CounterDisplay count={count} />

                {error && (
                    <div className="mb-4 text-center text-sm font-semibold text-rose-500 animate-pulse">
                        {error}
                    </div>
                )}

                <ControlButtons
                    onIncrease={increase}
                    onDecrease={decrease}
                    onReset={reset}
                />

                <History history={history} />

                <p className="mt-8 text-center text-xs font-semibold text-gray-400 dark:text-gray-500">
                    Keyboard Shortcuts: [↑] Up • [↓] Down • [Space] Reset
                </p>
            </div>
        </div>
    );
}

export default Counter;