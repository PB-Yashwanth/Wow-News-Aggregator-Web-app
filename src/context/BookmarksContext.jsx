import { createContext, useContext, useEffect, useMemo, useState } from "react";

const BookmarksContext = createContext(null);

const STORAGE_KEY = "wow_bookmarks_v1";

function safeParse(value, fallback) {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
}

export function BookmarksProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? safeParse(raw, []) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  }, [bookmarks]);

  const api = useMemo(() => {
    const isBookmarked = (url) => bookmarks.some((a) => a.url === url);

    const addBookmark = (article) => {
      if (!article?.url) return;
      setBookmarks((prev) => {
        if (prev.some((a) => a.url === article.url)) return prev;
        return [article, ...prev];
      });
    };

    const removeBookmark = (url) => {
      setBookmarks((prev) => prev.filter((a) => a.url !== url));
    };

    const toggleBookmark = (article) => {
      if (!article?.url) return;
      setBookmarks((prev) => {
        const exists = prev.some((a) => a.url === article.url);
        return exists ? prev.filter((a) => a.url !== article.url) : [article, ...prev];
      });
    };

    const clearBookmarks = () => setBookmarks([]);

    return { bookmarks, isBookmarked, addBookmark, removeBookmark, toggleBookmark, clearBookmarks };
  }, [bookmarks]);

  return <BookmarksContext.Provider value={api}>{children}</BookmarksContext.Provider>;
}

export function useBookmarks() {
  const ctx = useContext(BookmarksContext);
  if (!ctx) throw new Error("useBookmarks must be used inside BookmarksProvider");
  return ctx;
}