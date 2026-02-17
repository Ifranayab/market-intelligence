// // import { supabase } from "@/lib/supabase";

// // export interface MarketSnapshot {
// //   Date: string;
// //   Open: number;
// //   High: number;
// //   Low: number;
// //   Close: number;
// //   Volume: number;
// //   MA_20: number;
// //   MA_50: number;
// //   RSI_14: number;
// //   Ticker: string;
// // }

// // export const stockService = {
// //   async getLatestSnapshot(ticker: string): Promise<MarketSnapshot | null> {
// //     const { data, error } = await supabase
// //       .from("market_intelligence")
// //       .select("*")
// //       .eq("Ticker", ticker)
// //       .order("Date", { ascending: false })
// //       .limit(1)
// //       .single();

// //     if (error) return null;
// //     return data as MarketSnapshot;
// //   },

// //   async getHistory(ticker: string, limit = 100): Promise<MarketSnapshot[]> {
// //     const { data, error } = await supabase
// //       .from("market_intelligence")
// //       .select("*")
// //       .eq("Ticker", ticker)
// //       .order("Date", { ascending: true })
// //       .limit(limit);

// //     return (data as MarketSnapshot[]) || [];
// //   }
// // };


// // import { supabase } from "@/lib/supabase";

// // export interface MarketSnapshot {
// //   date: string;
// //   open: number;
// //   high: number;
// //   low: number;
// //   close: number;
// //   volume: number;
// //   ma_20: number;
// //   ma_50: number;
// //   rsi_14: number;
// //   ticker: string;
// // }

// // export const stockService = {
// //   async getLatestSnapshot(ticker: string): Promise<MarketSnapshot | null> {
// //     const { data, error } = await supabase
// //       .from("market_intelligence")
// //       .select("*")
// //       .eq("ticker", ticker)
// //       .order("date", { ascending: false })
// //       .limit(1)
// //       .single();

// //     if (error) {
// //       console.error("LatestSnapshot error:", error);
// //       return null;
// //     }

// //     return data as MarketSnapshot;
// //   },

// //   async getHistory(ticker: string, limit = 100): Promise<MarketSnapshot[]> {
// //     const { data, error } = await supabase
// //       .from("market_intelligence")
// //       .select("*")
// //       .eq("ticker", ticker)
// //       .order("date", { ascending: true })
// //       .limit(limit);

// //     if (error) {
// //       console.error("History error:", error);
// //       return [];
// //     }

// //     return (data as MarketSnapshot[]) || [];
// //   }
// // };

// import { supabase } from "@/lib/supabase";

// export interface MarketSnapshot {
//   Date: string;
//   Open: number;
//   High: number;
//   Low: number;
//   Close: number;
//   Volume: number;
//   MA_20: number;
//   MA_50: number;
//   RSI_14: number;
//   Ticker: string;
//   updated_at: string; // <--- ADD THIS LINE
// }

// export const stockService = {
//   // Fetches the single most recent row for the ticker
//   async getLatestSnapshot(ticker: string): Promise<MarketSnapshot | null> {
//     const { data, error } = await supabase
//       .from("market_intelligence")
//       .select("*")
//       .eq("Ticker", ticker)
//       .order("Date", { ascending: false })
//       .limit(1)
//       .maybeSingle(); // Use maybeSingle to avoid errors if the table is empty

//     if (error) {
//       console.error("Fetch Error (Latest):", error.message);
//       return null;
//     }
//     return data as MarketSnapshot;
//   },

//   // Fetches the last 100 rows for the price chart
//   async getHistory(ticker: string, limit = 100): Promise<MarketSnapshot[]> {
//     const { data, error } = await supabase
//       .from("market_intelligence")
//       .select("*")
//       .eq("Ticker", ticker)
//       .order("Date", { ascending: true })
//       .limit(limit);

//     if (error) {
//       console.error("Fetch Error (History):", error.message);
//       return [];
//     }
//     return (data as MarketSnapshot[]) || [];
//   }
// };
// import { supabase } from "@/lib/supabase";

// export interface MarketSnapshot {
//   Date: string;
//   Open: number;
//   High: number;
//   Low: number;
//   Close: number;
//   Volume: number;
//   MA_20: number;
//   MA_50: number;
//   RSI_14: number;
//   Ticker: string;
//   updated_at?: string; // For UI display mapping
//   ML_Confidence: number; 
//   Market_Regime: string;
// }

// export const stockService = {
//   /**
//    * 1. Fetches the single most recent row for a specific ticker
//    */
//   async getLatestSnapshot(ticker: string): Promise<MarketSnapshot | null> {
//     const { data, error } = await supabase
//       .from("market_intelligence")
//       .select("*")
//       .eq("Ticker", ticker)
//       .order("Date", { ascending: false })
//       .limit(1)
//       .maybeSingle();

//     if (error) {
//       console.error("Fetch Error (Latest):", error.message);
//       return null;
//     }
//     return data as MarketSnapshot;
//   },

//   /**
//    * 2. Fetches history for the price chart
//    */
//   async getHistory(ticker: string, limit = 100): Promise<MarketSnapshot[]> {
//     const { data, error } = await supabase
//       .from("market_intelligence")
//       .select("*")
//       .eq("Ticker", ticker)
//       .order("Date", { ascending: true })
//       .limit(limit);

//     if (error) {
//       console.error("Fetch Error (History):", error.message);
//       return [];
//     }
//     return (data as MarketSnapshot[]) || [];
//   },

//   /**
//    * 3. Fetches the "Best of 6" companies from the dataset.
//    * Logic: Prioritizes 'Bullish' regimes, then fills the rest with highest confidence.
//    */
//   async getTopRecommendations(limit = 6): Promise<MarketSnapshot[]> {
//     const { data, error } = await supabase
//       .from("market_intelligence")
//       .select("*")
//       .order("Date", { ascending: false })
//       .order("ML_Confidence", { ascending: false })
//       .limit(200); // Pool of 200 to find unique tickers

//     if (error || !data) {
//       console.error("Fetch Error (Recommendations):", error?.message);
//       return [];
//     }

//     // Ensure we only have the LATEST entry for each unique Ticker
//     const latestMap = new Map<string, MarketSnapshot>();
//     data.forEach((item) => {
//       if (!latestMap.has(item.Ticker)) {
//         latestMap.set(item.Ticker, item);
//       }
//     });

//     const allLatestStocks = Array.from(latestMap.values());

//     // STEP 1: Filter for Bullish stocks
//     const bullish = allLatestStocks.filter(s => 
//       s.Market_Regime?.toLowerCase().includes('bull')
//     );

//     // STEP 2: Filter for non-bullish stocks (Neutral/Stable/etc)
//     const others = allLatestStocks.filter(s => 
//       !s.Market_Regime?.toLowerCase().includes('bull')
//     );

//     // STEP 3: Combine. If bullish has 2, it takes 4 from others to make 6.
//     const finalSelection = [...bullish, ...others].slice(0, limit);

//     return finalSelection;
//   }
// };
import { supabase } from "@/lib/supabase";

export interface MarketSnapshot {
  Date: string;
  Open: number;
  High: number;
  Low: number;
  Close: number;
  Volume: number;
  MA_20: number;
  MA_50: number;
  RSI_14: number;
  Ticker: string;
  updated_at?: string;
  ML_Confidence: number;
  Market_Regime: string;
}

export const stockService = {
  // 🔹 Latest snapshot for a single ticker
  async getLatestSnapshot(ticker: string): Promise<MarketSnapshot | null> {
    const { data, error } = await supabase
      .from("latest_market_intelligence")
      .select("*")
      .eq("Ticker", ticker)
      .maybeSingle();

    if (error) return null;
    return data as MarketSnapshot;
  },

  // 🔹 Historical data for charts
  async getHistory(
    ticker: string,
    limit = 100
  ): Promise<MarketSnapshot[]> {
    const { data, error } = await supabase
      .from("market_intelligence")
      .select("*")
      .eq("Ticker", ticker)
      .order("Date", { ascending: true })
      .limit(limit);

    if (error || !data) return [];
    return data as MarketSnapshot[];
  },

  // 🔹 Top recommendations (dashboard)
  async getTopRecommendations(limit = 6): Promise<MarketSnapshot[]> {
    const { data, error } = await supabase
      .from("latest_market_intelligence")
      .select("*")
      .order("ML_Confidence", { ascending: false });

    if (error || !data) return [];

    const bullish = data.filter((s) =>
      s.Market_Regime?.toLowerCase().includes("bull")
    );
    const others = data.filter(
      (s) => !s.Market_Regime?.toLowerCase().includes("bull")
    );

    return [...bullish, ...others].slice(0, limit);
  },

  // 🔹 Alphabetical list A → Z (✅ PUT IT HERE)
  async getAllAlphabetical(): Promise<MarketSnapshot[]> {
    const { data, error } = await supabase
      .from("latest_market_intelligence")
      .select("*")
      .order("Ticker", { ascending: true });

    if (error || !data) return [];
    return data as MarketSnapshot[];
  },

  // 🔥 Best → Worst ranking (Compare page)
  async getRankedStocks(): Promise<MarketSnapshot[]> {
    const { data, error } = await supabase
      .from("latest_market_intelligence")
      .select("*");

    if (error || !data) return [];

    const ranked = data
      .map((stock) => {
        const regimeScore =
          stock.Market_Regime?.toLowerCase().includes("bull") ? 3 :
          stock.Market_Regime?.toLowerCase().includes("neutral") ? 2 : 1;

        const rsiBonus =
          stock.RSI_14 > 55 ? 10 :
          stock.RSI_14 < 45 ? -10 : 0;

        const score =
          regimeScore * 100 +
          stock.ML_Confidence * 100 +
          rsiBonus;

        return { ...stock, _score: score };
      })
      .sort((a, b) => b._score - a._score);

    return ranked;
  }
};
