import { Helmet } from "react-helmet-async";
import { useParams, useLocation } from "react-router-dom";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";
import { useFetchNews } from "../hooks/useFetchNews";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";

export default function Category() {
  const { category = "general" } = useParams();
  const { articles, loading, error, hasMore, loadMore, refresh } =
    useFetchNews(category);

  const loadMoreRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    loading,
  });

  const location = useLocation();

  const title = `${category[0].toUpperCase() + category.slice(1)} News | WOW News`;

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta
          name="description"
          content={`Latest ${category} headlines with a polished reading experience.`}
        />
        <link rel="canonical" href={`https://news-aggregator-hkjabnhla-pbyashwanth-s-projects.vercel.app${location.pathname}`} />
      </Helmet>

      <main className="min-h-screen gradient-bg pt-4">
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-display font-bold text-gray-900 dark:text-white capitalize">
                  {category} news
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  Fresh stories with premium UI.
                </p>
              </div>

              <button
                onClick={refresh}
                className="px-5 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 hover:shadow-md transition"
              >
                Refresh
              </button>
            </div>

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
                No articles found for this category right now.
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
                You’ve reached the end.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}