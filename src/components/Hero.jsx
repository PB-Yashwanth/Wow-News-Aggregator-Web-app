import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80&auto=format&fit=crop";

export default function Hero({ featuredArticle }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 opacity-30 dark:opacity-20">
        <div className="absolute top-24 left-10 w-72 h-72 bg-primary-400 rounded-full blur-3xl animate-float" />
        <div
          className="absolute top-44 right-10 w-72 h-72 bg-accent-400 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "-2s" }}
        />
        <div
          className="absolute bottom-16 left-1/2 w-72 h-72 bg-pink-400 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      {/* You can tweak pt-24 → pt-28 or pt-20 to change vertical spacing */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16">
        {/* items-start ensures both columns align at the top */}
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card">
              <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-300" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Your daily news, beautifully curated
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-display font-extrabold leading-tight">
              <span className="text-gray-900 dark:text-white">Stay informed.</span>
              <br />
              <span className="gradient-text">Stay ahead.</span>
            </h1>

            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              A premium UI news experience with smooth interactions, skeleton loading, dark mode and clean layouts.
            </p>

            <div className="flex flex-wrap gap-2">
              {["technology", "business", "science", "health"].map((c) => (
                <Link
                  key={c}
                  to={`/category/${c}`}
                  className="px-4 py-2 rounded-full text-sm font-semibold bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-800 hover:shadow-md hover:-translate-y-0.5 transition"
                >
                  {c[0].toUpperCase() + c.slice(1)}
                </Link>
              ))}
            </div>

            <Link
              to="/category/technology"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-primary-600 to-accent-500 shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/30 hover:scale-[1.02] transition"
            >
              Explore news <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {featuredArticle && (
            <motion.div
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-3xl opacity-20 blur-2xl" />
              <div className="relative glass-card rounded-3xl overflow-hidden shadow-2xl">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={featuredArticle.urlToImage || FALLBACK_IMAGE}
                    alt={featuredArticle.title}
                    className={`w-full h-full object-cover hover:scale-110 transition-transform duration-700 ${
                      loaded ? "blur-0" : "blur-md"
                    } transition-filter duration-300`}
                    loading="lazy"
                    onLoad={() => setLoaded(true)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0" />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span className="font-semibold text-primary-700 dark:text-primary-300">
                      {featuredArticle.source?.name ?? "Source"}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(featuredArticle.publishedAt).toLocaleDateString(
                        undefined,
                        {
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white line-clamp-2">
                    {featuredArticle.title}
                  </h2>

                  <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
                    {featuredArticle.description}
                  </p>

                  <a
                    href={featuredArticle.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-primary-700 dark:text-primary-300 font-semibold"
                  >
                    Read full story <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}