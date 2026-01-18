import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ArticleContext = createContext(null);

const STORAGE_KEY = "wow_articles_v1";

function safeParse(value, fallback) {
  try {
    return JSON.parse(value) ?? fallback;
  } catch {
    return fallback;
  }
}

export function ArticleProvider({ children }) {
  const [articles, setArticles] = useState(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? safeParse(raw, []) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
  }, [articles]);

  const addArticle = (article) => {
    if (!article?.url) return;
    setArticles((prev) => {
      const exists = prev.find((a) => a.url === article.url);
      if (exists) return prev; // already saved
      return [article, ...prev.slice(0, 50)]; // keep last 50
    });
  };

  const getArticle = (slug) => {
    return articles.find((a) => slugify(a.title) === slug);
  };

  const value = useMemo(() => ({ addArticle, getArticle }), [articles]);

  return <ArticleContext.Provider value={value}>{children}</ArticleContext.Provider>;
}

export function useArticle() {
  const ctx = useContext(ArticleContext);
  if (!ctx) throw new Error("useArticle must be used inside ArticleProvider");
  return ctx;
}

// Helper to create slug from title
function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}