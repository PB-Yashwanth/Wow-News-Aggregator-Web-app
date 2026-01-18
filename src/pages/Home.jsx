import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import NewsCard from "../components/NewsCard";
import SkeletonCard from "../components/SkeletonCard";
import { useFetchNews } from "../hooks/useFetchNews";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import { useLocation } from "react-router-dom";

export default function Home() {
  const { articles, loading, error, hasMore, loadMore, refresh } =
    useFetchNews("general");

  // Split first article for Hero, rest for the grid
  const featured = articles[0];
  const list = articles.slice(1);

  // Hook up the infinite scroll
  const loadMoreRef = useInfiniteScroll({
    onLoadMore: loadMore,
    hasMore,
    loading,
  });

  const location = useLocation();

  return (
    <>
      <Helmet>
        <title>WOW News | Beautiful News Experience</title>
        <meta
          name="description"
          content="A premium, frontend-first news aggregator with smooth UX, skeleton loaders, dark mode and polished UI."
        />
        <link rel="canonical" href={`https://news-aggregator-hkjabnhla-pbyashwanth-s-projects.vercel.app${location.pathname}`} />
      </Helmet>

      <main className="min-h-screen gradient-bg pb-20">
        {/* 
           1. Hero Section 
           Only show if we actually have data, or if we are loading the very first batch 
        */}
        {(featured || loading) && (
           <Hero featuredArticle={featured} loading={loading && !featured} />
        )}

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            
            {/* Header Area */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white">
                  Latest headlines
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Clean layout, smooth motion, premium cards.
                </p>
              </div>

              <button
                onClick={refresh}
                className="px-5 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 hover:shadow-md transition cursor-pointer active:scale-95"
              >
                Refresh
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 border border-red-200/60 dark:border-red-900/40">
                {error}
              </div>
            )}

            {/* 
                2. Main News Grid 
            */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* If initial load and empty, show Skeletons */}
              {loading && list.length === 0
                ? Array.from({ length: 6 }).map((_, i) => (
                    <SkeletonCard key={i} />
                  ))
                : list.map((a, i) => (
                    <NewsCard key={`${a.url}-${i}`} article={a} index={i} />
                  ))}
            </div>

            {/* 
                3. Pagination / Infinite Scroll Loading State 
                We append these skeletons to the END of the grid when loading MORE data
            */}
            {loading && list.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={`more-skeleton-${i}`} />
                ))}
              </div>
            )}

            {/* 
               4. The Infinite Scroll Trigger (Sentinel)
               Placed AT THE BOTTOM. When this scrolls into view, loadMore fires.
               We render it if we have more data to load.
            */}
            {hasMore && (
              <div 
                ref={loadMoreRef} 
                className="h-10 w-full mt-8 flex items-center justify-center pointer-events-none opacity-0"
              >
                <span className="sr-only">Loading more...</span>
              </div>
            )}

            {/* 5. End of Content Message */}
            {!loading && !hasMore && list.length > 0 && (
              <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-12 mb-8">
                You’ve reached the end of the feed.
              </p>
            )}
          </div>
        </section>
      </main>
    </>
  );
}