import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const LoadingContext = createContext(null);

export function LoadingProvider({ children }) {
  const [activeCount, setActiveCount] = useState(0);
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const timerRef = useRef(null);

  const start = () => setActiveCount((c) => c + 1);
  const done = () => setActiveCount((c) => Math.max(0, c - 1));

  const pulse = (ms = 300) => {
    start();
    window.setTimeout(() => done(), ms);
  };

  useEffect(() => {
    if (activeCount > 0) {
      setVisible(true);
      setProgress((p) => (p < 10 ? 10 : p));

      if (!timerRef.current) {
        timerRef.current = window.setInterval(() => {
          setProgress((p) => {
            if (p >= 90) return 90;
            const bump = Math.random() * 8 + 3;
            return Math.min(90, p + bump);
          });
        }, 250);
      }
      return;
    }

    if (activeCount === 0 && visible) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setProgress(100);
      const t = window.setTimeout(() => {
        setVisible(false);
        setProgress(0);
      }, 220);
      return () => window.clearTimeout(t);
    }
  }, [activeCount, visible]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const value = useMemo(
    () => ({ visible, progress, start, done, pulse }),
    [visible, progress]
  );

  return <LoadingContext.Provider value={value}>{children}</LoadingContext.Provider>;
}

export function useLoading() {
  const ctx = useContext(LoadingContext);
  if (!ctx) throw new Error("useLoading must be used inside LoadingProvider");
  return ctx;
}