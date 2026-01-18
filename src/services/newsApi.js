const PAGE_SIZE = 10;
export const pageSize = PAGE_SIZE;

const API_KEY = import.meta.env.VITE_NEWSAPIAI_KEY;
const ENDPOINT = "https://newsapi.ai/api/v1/article/getArticles";

const IMAGE_PROXY = "https://cors-proxy-delta-ten.vercel.app/"; // your deployed proxy

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80&auto=format&fit=crop";

const KEYWORDS = {
  general: ["breaking news", "headline", "top story"],
  technology: ["technology", "AI", "software", "cybersecurity", "smartphone"],
  business: ["business", "finance", "stock market", "economy", "inflation"],
  science: ["science", "research", "space", "discovery", "nasa"],
  health: ["health", "medicine", "wellness", "fitness", "hospital"],
  sports: ["sports", "football", "cricket", "nba", "fifa"],
  entertainment: ["entertainment", "movie", "music", "celebrity", "netflix"],
};

const mockNews = [
  {
    title: "Demo: AI transforms healthcare diagnostics",
    description: "Mock fallback article so the UI still looks premium if API fails.",
    url: "https://example.com/mock-1",
    urlToImage:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80&auto=format&fit=crop",
    source: { name: "WOW News" },
    publishedAt: new Date().toISOString(),
    _category: "technology",
  },
  // Add more mock articles as needed
];

function normalize(item) {
  return {
    title: item?.title ?? "Untitled",
    description: item?.summary ?? item?.body?.slice?.(0, 180) ?? "",
    url: item?.url ?? "#",
    urlToImage: item?.image ? IMAGE_PROXY + item.image : FALLBACK_IMAGE,
    source: { name: item?.source?.title || item?.source?.uri || "Source" },
    publishedAt: item?.dateTimePub || item?.dateTime || new Date().toISOString(),
  };
}

async function post(body) {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.error || data?.message || `newsapi.ai ${res.status}`);
  }
  return data;
}

function buildCategoryQuery(category) {
  const words = KEYWORDS[category] || KEYWORDS.general;

  return {
    $query: {
      $and: [
        {
          $or: words.map((w) => ({ keyword: w })),
        },
      ],
    },
    $filter: { lang: "eng" },
  };
}

export async function fetchNews(category = "general", page = 1) {
  if (!navigator.onLine) {
    const filtered =
      category === "general"
        ? mockNews
        : mockNews.filter((a) => a._category === category);
    return { articles: filtered.slice(0, PAGE_SIZE), totalResults: filtered.length };
  }

  if (!API_KEY) throw new Error("Missing VITE_NEWSAPIAI_KEY in .env");

  const data = await post({
    apiKey: API_KEY,
    query: buildCategoryQuery(category),
    resultType: "articles",
    articlesSortBy: "date",
    articlesCount: PAGE_SIZE,
    articlesPage: page,
    includeArticleImage: true,
  });

  const results = data?.articles?.results ?? [];
  const articles = results.map(normalize);

  return {
    articles,
    totalResults: data?.articles?.totalResults ?? articles.length,
  };
}

export async function searchNews(query, page = 1) {
  if (!navigator.onLine) {
    return { articles: mockNews, totalResults: mockNews.length };
  }

  if (!API_KEY) throw new Error("Missing VITE_NEWSAPIAI_KEY in .env");

  const data = await post({
    apiKey: API_KEY,
    query: {
      $query: { $and: [{ keyword: query }] },
      $filter: { lang: "eng" },
    },
    resultType: "articles",
    articlesSortBy: "date",
    articlesCount: PAGE_SIZE,
    articlesPage: page,
    includeArticleImage: true,
  });

  const results = data?.articles?.results ?? [];
  const articles = results.map(normalize);

  return {
    articles,
    totalResults: data?.articles?.totalResults ?? articles.length,
  };
}