import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { Trash2 } from "lucide-react";
import { useBookmarks } from "../context/BookmarksContext";
import NewsCard from "../components/NewsCard";

export default function Bookmarks() {
  const { bookmarks, clearBookmarks } = useBookmarks();
  const location = useLocation();

  return (
    <>
      <Helmet>
        <title>Bookmarks | WOW News</title>
        <meta name="description" content="Your saved stories on WOW News." />
        <link rel="canonical" href={`https://news-aggregator-hkjabnhla-pbyashwanth-s-projects.vercel.app${location.pathname}`} />
      </Helmet>

      <main className="min-h-screen gradient-bg pt-4">
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-4xl font-display font-bold text-gray-900 dark:text-white">
                  Bookmarks
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Saved stories (stored in localStorage).
                </p>
              </div>

              {bookmarks.length > 0 && (
                <button
                  onClick={clearBookmarks}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-800 dark:text-gray-200 hover:shadow-md transition"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear all
                </button>
              )}
            </div>

            {bookmarks.length === 0 && (
              <div className="mt-10 glass-card rounded-2xl p-8">
                <p className="text-gray-700 dark:text-gray-300">
                  No bookmarks yet. Go back to{" "}
                  <Link className="font-semibold text-primary-700 dark:text-primary-300" to="/">
                    Home
                  </Link>{" "}
                  and save a story.
                </p>
              </div>
            )}

            {bookmarks.length > 0 && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {bookmarks.map((a, i) => (
                  <NewsCard key={(a.url || "u") + i} article={a} index={i} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}