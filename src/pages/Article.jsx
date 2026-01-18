import { Helmet } from "react-helmet-async";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ExternalLink, Bookmark, Share2, Copy, Clock } from "lucide-react";
import { useBookmarks } from "../context/BookmarksContext";
import { useToast } from "../context/ToastContext";
import { useArticle } from "../context/ArticleContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80&auto=format&fit=crop";

function readingTime(text = "") {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200)); // 200 wpm
}

export default function Article() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // eslint-disable-next-line no-unused-vars
  const { slug } = useParams();
  
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { addToast } = useToast();
  
  // Safe destructuring in case Context isn't fully set up yet
  const articleContext = useArticle();
  const getArticle = articleContext?.getArticle || (() => null);

  // STRATEGY: 
  // 1. Try to get article from React Router State (passed from NewsCard click)
  // 2. If user refreshed page, try to find it in Context by slug
  const article = location.state?.article || getArticle(slug);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const meta = useMemo(() => {
    if (!article) return null;
    const desc = article.description || "";
    return {
      title: article.title || "Article | WOW News",
      desc,
      minutes: readingTime(`${article.title ?? ""} ${desc}`),
      source: article.source?.name ?? "Source",
      date: article.publishedAt
        ? new Date(article.publishedAt).toLocaleString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })
        : "",
      image: article.urlToImage || FALLBACK_IMAGE,
    };
  }, [article]);

  const onShare = async () => {
    if (!article?.url) return;

    try {
      if (navigator.share) {
        await navigator.share({ title: article.title, url: article.url });
      } else {
        await navigator.clipboard.writeText(article.url);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
        addToast("Link copied to clipboard");
      }
    } catch {
      // user cancelled / not allowed
    }
  };

  const onCopy = async () => {
    if (!article?.url) return;
    await navigator.clipboard.writeText(article.url);
    setCopied(true);
    addToast("Link copied to clipboard");
    setTimeout(() => setCopied(false), 1200);
  };

  // ERROR STATE: If article data is missing (e.g. direct link visit without Context setup)
  if (!article) {
    return (
      <main className="min-h-screen gradient-bg pt-24 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-gray-800 text-center">
            <h1 className="text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">
              Article not found
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              The article data is missing. This usually happens if you refresh on a specific article page without a backend database.
            </p>

            <div className="flex justify-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition"
              >
                Go Back
              </button>
              <Link
                to="/"
                className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-500/30"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const saved = isBookmarked(article.url);

  return (
    <>
      <Helmet>
        <title>{meta.title}</title>
        <meta name="description" content={meta.desc} />
        <link rel="canonical" href={`https://wow-news.vercel.app${location.pathname}`} />
      </Helmet>

      <main className="min-h-screen gradient-bg pt-4 pb-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          
          {/* Top Navigation Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <button
              onClick={() => navigate(-1)}
              className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white hover:shadow-md transition text-sm font-medium"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </button>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                onClick={() => toggleBookmark(article)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border transition text-sm font-medium ${
                  saved
                    ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                    : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                }`}
              >
                <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
                {saved ? "Saved" : "Save"}
              </button>

              <button
                onClick={onShare}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:shadow-md transition text-sm font-medium"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>

              <button
                onClick={onCopy}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-200 hover:shadow-md transition text-sm font-medium"
              >
                <Copy className="w-4 h-4" />
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Main Article Content */}
          <article className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-200/50 dark:border-gray-800">
            {/* Hero Image */}
            <div className="relative h-[240px] sm:h-[400px] overflow-hidden group">
              <img
                src={meta.image}
                alt={meta.title}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/90 mb-4">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/20 font-medium">
                    {meta.source}
                  </span>
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {meta.date}
                  </span>
                  <span>•</span>
                  <span>{meta.minutes} min read</span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-bold text-white leading-tight shadow-sm">
                  {article.title}
                </h1>
              </div>
            </div>

            {/* Article Description & Action */}
            <div className="p-6 sm:p-10">
              <p className="text-lg sm:text-xl leading-relaxed text-gray-700 dark:text-gray-300 mb-10">
                {article.description || "Click the button below to read the full story on the original website."}
              </p>

              <div className="border-t border-gray-100 dark:border-gray-800 pt-8">
                <a
                  href={article.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 w-full sm:w-auto justify-center"
                >
                  Read original article <ExternalLink className="w-5 h-5" />
                </a>
                <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                  You will be redirected to {article.source?.name || "the source website"}.
                </p>
              </div>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}