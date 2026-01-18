import { useCallback, useEffect, useState } from "react";
import { fetchNews, searchNews, pageSize } from "../services/newsApi";
import { useLoading } from "../context/LoadingContext";

export function useFetchNews(category = "general", searchQuery = "") {
  const { start, done } = useLoading();

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const load = useCallback(
    async (mode = "reset") => {
      start();
      try {
        setLoading(true);
        setError(null);

        const nextPage = mode === "more" ? page + 1 : 1;

        const data = searchQuery
          ? await searchNews(searchQuery, nextPage)
          : await fetchNews(category, nextPage);

        // Extract total results from API response
        const totalResults = data.totalResults;
        const totalFetched = page * pageSize;

        // Set articles and page
        setArticles((prev) =>
          mode === "more" ? [...prev, ...data.articles] : data.articles
        );
        setPage(nextPage);

        // Calculate hasMore: there are more pages if we haven't reached totalResults
        setHasMore(totalFetched < totalResults);
      } catch (e) {
        setError(e?.message ?? "Something went wrong");
      } finally {
        setLoading(false);
        done();
      }
    },
    [category, searchQuery, page, start, done]
  );

  useEffect(() => {
    load("reset");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, searchQuery]);

  return {
    articles,
    loading,
    error,
    hasMore,
    loadMore: () => load("more"),
    refresh: () => load("reset"),
  };
}