import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { fractionRead, progressOf, readLibrary, saveProgress, unfinished, type Card } from "../../../lib/library";

// Shows a bar at the top, remembers the place, and offers to go back to it next time
export function ReadingProgress({ card, children }: { card: Card; children: ReactNode }) {
  const content = useRef<HTMLDivElement>(null);
  const [fraction, setFraction] = useState(0);
  const [resumeAt, setResumeAt] = useState(() => {
    const library = readLibrary(localStorage);
    return unfinished(library).some((one) => one.card.id === card.id) ? progressOf(library, card.id) : 0;
  });

  const measure = useCallback(() => {
    if (!content.current) return 0;
    const { top, height } = content.current.getBoundingClientRect();
    return fractionRead(top, height, window.innerHeight);
  }, []);

  useEffect(() => {
    let timer: number | undefined;
    const onScroll = () => {
      setFraction(measure());
      // save after a short pause, not for every pixel
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        try {
          saveProgress(localStorage, card, measure());
        } catch {
          // the place is not remembered, but reading still works
        }
      }, 300);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [card, measure]);

  const resume = () => {
    const box = content.current;
    if (!box) return;
    const { top, height } = box.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + top + resumeAt * (height - window.innerHeight) });
    setResumeAt(0);
  };

  const percent = Math.round(fraction * 100);
  return (
    <>
      <div
        role="progressbar"
        aria-label="Reading progress"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="fixed top-0 left-0 z-50 h-0.5 bg-text-primary"
        style={{ width: `${percent}%` }}
      />
      {resumeAt > 0 && (
        <button
          type="button"
          onClick={resume}
          className="mb-8 rounded-full border border-border px-4 py-2 text-sm text-text-secondary hover:text-text-primary cursor-pointer"
        >
          Continue from {Math.round(resumeAt * 100)}%
        </button>
      )}
      <div ref={content}>{children}</div>
    </>
  );
}
