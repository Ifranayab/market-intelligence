import { supabase } from "@/lib/supabase";

const CACHE_MINUTES = 60;

// ✅ Sentiment type
export type Sentiment = "positive" | "neutral" | "negative";

// ✅ Normalized news shape used by UI
export interface NormalizedNewsItem {
  title: string;
  description?: string;
  url: string;
  publishedAt?: string;
  source?: { name?: string };
  sentiment: Sentiment;
  tickers?: string[];
}

// ✅ Simple sentiment inference (replace later with ML)
const inferSentiment = (text: string): Sentiment => {
  const t = text.toLowerCase();

  if (
    t.includes("surge") ||
    t.includes("gain") ||
    t.includes("beats") ||
    t.includes("growth") ||
    t.includes("wins")
  ) {
    return "positive";
  }

  if (
    t.includes("fall") ||
    t.includes("loss") ||
    t.includes("miss") ||
    t.includes("decline") ||
    t.includes("risk")
  ) {
    return "negative";
  }

  return "neutral";
};

// ✅ MAIN FUNCTION
export const getSmartNews = async (
  ticker?: string
): Promise<NormalizedNewsItem[]> => {
  const cacheKey = ticker || "GLOBAL";

  // 1️⃣ Try fresh cache
  const { data: cached } = await supabase
    .from("news_cache")
    .select("*")
    .eq("ticker", cacheKey)
    .gt(
      "fetched_at",
      new Date(Date.now() - CACHE_MINUTES * 60000).toISOString()
    )
    .single();

  if (cached?.articles) {
    return normalizeArticles(cached.articles);
  }

  // 2️⃣ Fetch from NewsAPI
  try {
    const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

    const query = ticker
      ? `q=${ticker}`
      : `q=stock market OR equities OR finance`;

    const response = await fetch(
      `https://newsapi.org/v2/everything?${query}&apiKey=${API_KEY}&pageSize=20`
    );

    if (!response.ok) {
      throw new Error(`API_ERROR_${response.status}`);
    }

    const json = await response.json();

    if (json.articles?.length) {
      // 3️⃣ Save to cache
      await supabase.from("news_cache").upsert(
        {
          ticker: cacheKey,
          articles: json.articles,
          provider: "newsapi",
          fetched_at: new Date().toISOString(),
        },
        { onConflict: "ticker" }
      );

      return normalizeArticles(json.articles);
    }
  } catch (err) {
    console.warn("⚠️ NewsAPI failed, using stale cache");
  }

  // 4️⃣ Fallback to stale cache
  const { data: stale } = await supabase
    .from("news_cache")
    .select("articles")
    .eq("ticker", cacheKey)
    .order("fetched_at", { ascending: false })
    .limit(1)
    .single();

  return stale?.articles ? normalizeArticles(stale.articles) : [];
};

// 🔁 Normalize raw NewsAPI → UI-friendly format
function normalizeArticles(articles: any[]): NormalizedNewsItem[] {
  return articles.map((a) => {
    const text = `${a.title || ""} ${a.description || ""}`;

    return {
      title: a.title,
      description: a.description,
      url: a.url,
      publishedAt: a.publishedAt,
      source: { name: a.source?.name || "Market News" },
      sentiment: inferSentiment(text),
      tickers: [],
    };
  });
}
