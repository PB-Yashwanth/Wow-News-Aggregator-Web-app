import { useEffect, useRef } from "react";

export function useInfiniteScroll({
  onLoadMore,
  hasMore,
  loading,
  rootMargin = "300px",
}) {
  const ref = useRef(null);
  const busyRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!hasMore) return;
    if (typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        if (!hasMore || loading) return;
        if (busyRef.current) return;

        busyRef.current = true;
        Promise.resolve(onLoadMore?.()).finally(() => {
          busyRef.current = false;
        });
      },
      {
        root: null,
        rootMargin,
        threshold: 0.1,
      }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [onLoadMore, hasMore, loading, rootMargin]);

  return ref;
}