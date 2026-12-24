import { useRef, useState } from "react";

// Runs one change at a time, and keeps the reason when it fails
export const useAction = () => {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const running = useRef(false); // a second fast click must not run it twice

  const run = async (action: () => Promise<unknown>) => {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await action();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      running.current = false;
      setBusy(false);
    }
  };

  return { busy, error, run };
};
