import { Helmet } from "react-helmet-async";
import { useSearchParams, useLocation } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";
import { useFetchNews } from "../hooks/useFetchNews";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";

export default function Search() {
  const [params] = useSearchParams();
  const q = params.get("q") ?? "";

  const { articles, loading, error, hasMore, loadMore } = useFetchNews(
    "general",
    q
  );

  const loadMoreRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    loading,
  });

  const location = useLocation();

  return (
    <>
      <Helmet>
        <title>{`Search: ${q} | WOW News`}</title>
        <meta name="description" content={`Search results for ${q}`} />
        <link rel="canonical" href={`https://news-aggregator-hkjabnhla-pbyashwanth-s-projects.vercel.app${location.pathname}`} />
      </Helmet>

      <main className="min-h-screen gradient-bg pt-4">
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <h1 className="text-4xl font-display font-bold text-gray-900 dark:text-white">
              Search
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Results for:{" "}
              <span className="font-semibold text-primary-700 dark:text-primary-300">
                {q}
              </span>
            </p>

            {error && (
              <div className="mt-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200/60 dark:border-red-900/40">
                {error}
              </div>
            )}
          </div>
        </section>

        <section className="pb-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Empty state */}
            {!loading && !error && articles.length === 0 && (
              <div className="glass-card rounded-2xl p-8 text-gray-700 dark:text-gray-300">
                No results found. Try a different keyword.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {loading && articles.length === 0
                ? Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))
                : articles.map((a, i) => (
                    <NewsCard key={(a.url || "u") + i} article={a} index={i} />
                  ))}
            </div>

            {/* Infinite scroll trigger */}
            {articles.length > 0 && hasMore && <div ref={loadMoreRef} className="h-10" />}

            {/* Loading more skeletons */}
            {loading && articles.length > 0 && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            )}

            {/* End state */}
            {!loading && !hasMore && articles.length > 0 && (
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-10">
                No more results.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}