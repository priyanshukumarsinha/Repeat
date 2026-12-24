import { useEffect, useState } from "react";

type State<T> = { key: string; data?: T; error?: Error };

// Loads something again whenever the key changes, and drops an answer that is no longer wanted
export const useLoad = <T>(key: string, load: (key: string, signal: AbortSignal) => Promise<T>) => {
  const [state, setState] = useState<State<T>>({ key });

  useEffect(() => {
    const stop = new AbortController();
    load(key, stop.signal)
      .then((data) => !stop.signal.aborted && setState({ key, data }))
      .catch((error) => !stop.signal.aborted && setState({ key, error }));
    return () => stop.abort();
  }, [key, load]);

  // while a new key loads, do not show the old answer
  return state.key === key ? state : { key };
};
