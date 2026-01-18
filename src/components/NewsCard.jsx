import { motion } from "framer-motion";
import { Clock, ExternalLink, Bookmark } from "lucide-react";
import { useBookmarks } from "../context/BookmarksContext";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useToast } from "../context/ToastContext";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80&auto=format&fit=crop";

export default function NewsCard({ article, index = 0 }) {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { addToast } = useToast();

  const saved = isBookmarked(article.url);
  const [loaded, setLoaded] = useState(false);

  // --- THE FIX START ---
  // We use wsrv.nl (a free image proxy) to bypass CORS and Hotlink protection.
  // We also resize the image to 800px width to make your site faster.
  const getProxyImageUrl = (url) => {
    if (!url || url === "null") return FALLBACK_IMAGE;
    // Don't proxy if it's already the fallback or a data URL
    if (url.includes("unsplash.com") || url.startsWith("data:")) return url;
    
    // Encode the URL and pass it to the proxy
    return `https://wsrv.nl/?url=${encodeURIComponent(url)}&w=800&q=80`;
  };

  const rawImage = article.urlToImage || article.image || article.media;
  const [imageSrc, setImageSrc] = useState(FALLBACK_IMAGE);

  // Initialize image on load or change
  useEffect(() => {
    if (rawImage) {
      setImageSrc(getProxyImageUrl(rawImage));
    } else {
      setImageSrc(FALLBACK_IMAGE);
    }
    setLoaded(false);
  }, [rawImage]);
  // --- THE FIX END ---

  const when = (iso) => {
    try {
      const d = new Date(iso);
      const hours = Math.floor((Date.now() - d.getTime()) / 36e5);
      if (hours < 1) return "Just now";
      if (hours < 24) return `${hours}h ago`;
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
    } catch (e) {
      return "Recent";
    }
  };

  const openArticle = () => {
    const slug = article.title
      ? article.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")
      : "news-story";

    navigate(`/article/${slug}`, { state: { article } });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
      whileHover={{ y: -8 }}
      className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 dark:border-gray-800 cursor-pointer flex flex-col h-full"
      onClick={openArticle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && openArticle()}
    >
      <div className="relative h-52 overflow-hidden flex-shrink-0 bg-gray-200 dark:bg-gray-800">
        <img
          src={imageSrc}
          alt={article.title}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${
            loaded ? "opacity-100 blur-0" : "opacity-0 blur-lg"
          } transition-all duration-500`}
          loading="lazy"
          onLoad={() => setLoaded(true)}
          onError={() => {
            // If even the proxy fails, revert to fallback
            if (imageSrc !== FALLBACK_IMAGE) {
              setImageSrc(FALLBACK_IMAGE);
              setLoaded(true); // Force show the fallback
            }
          }}
        />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 pointer-events-none" />

        {/* Bookmark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleBookmark(article);
            addToast(saved ? "Removed from bookmarks" : "Saved to bookmarks");
          }}
          className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md transition-colors z-10 ${
            saved ? "bg-blue-600 text-white" : "bg-white/90 text-gray-800 hover:bg-white"
          }`}
        >
          <Bookmark className="w-4 h-4" fill={saved ? "currentColor" : "none"} />
        </button>

        {/* Source Badge */}
        <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full text-xs font-semibold bg-white/90 dark:bg-gray-900/80 text-gray-900 dark:text-white backdrop-blur shadow-sm">
          {article.source?.name ?? "Source"}
        </div>
      </div>

      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Clock className="w-4 h-4" />
          <span>{when(article.publishedAt)}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {article.title}
        </h3>

        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 flex-grow">
          {article.description ?? "Click to read the full story."}
        </p>

        <div className="pt-2 mt-auto">
          <a
            onClick={(e) => e.stopPropagation()}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Read original <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
    </motion.article>
  );
}