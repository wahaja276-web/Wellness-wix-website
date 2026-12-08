import { useEffect, useState } from "react";
import lotusMark from "../assets/images/Lotus mark.png";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    let currentProgress = 1;
    let completionTimer;

    const progressTimer = window.setInterval(() => {
      currentProgress += 1;
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        window.clearInterval(progressTimer);
        completionTimer = window.setTimeout(onComplete, 350);
      }
    }, 18);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(completionTimer);
    };
  }, [onComplete]);

  return (
    <main
      className="fixed inset-0 z-[9999] grid min-h-screen place-items-center bg-[#f8f5ee] px-6 text-[#26332a]"
      role="status"
      aria-live="polite"
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <div className="relative mb-8 grid size-40 place-items-center">
          <svg
            className="absolute inset-0 size-full -rotate-90"
            viewBox="0 0 160 160"
            aria-hidden="true"
          >
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="#ded9cc"
              strokeWidth="4"
            />
            <circle
              cx="80"
              cy="80"
              r="72"
              fill="none"
              stroke="orange"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="452.39"
              strokeDashoffset={452.39 - (452.39 * progress) / 100}
              className="transition-[stroke-dashoffset] duration-150 ease-out"
            />
          </svg>
          <div className="grid size-32 place-items-center rounded-full bg-black/40 shadow-xl shadow-[#26332a]/15">
            <img
              src={lotusMark}
              alt="Lumora lotus"
              className="size-24 object-contain"
            />
          </div>
        </div>
        <p className="font-serif text-lg tracking-[0.2em]">LUMORA</p>
        <p className="mt-2 text-sm text-[#817d70]">A moment for well-being</p>

        <div className="mt-8 flex w-full items-center gap-4">
          <div
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#ded9cc]"
            role="progressbar"
            aria-label="Page loading progress"
            aria-valuemin={1}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full rounded-full bg-[#68744f] transition-[width] duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="w-10 text-right text-sm tabular-nums text-[#68744f]">
            {progress}%
          </span>
        </div>
      </div>
    </main>
  );
};

export default Loader;
