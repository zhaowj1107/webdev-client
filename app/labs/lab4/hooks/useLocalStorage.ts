import { useEffect, useState } from "react";

export default function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    const first = requestAnimationFrame(() => {
      try {
        const saved = window.localStorage.getItem(key);
        if (saved !== null) setValue(JSON.parse(saved) as T);
      } catch {
        // storage unavailable (private mode) – keep the initial value
      }
    });
    return () => cancelAnimationFrame(first);
  }, [key]);
  const save = (next: T) => {
    setValue(next);
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // ignore
    }
  };
  return [value, save] as const;
}
