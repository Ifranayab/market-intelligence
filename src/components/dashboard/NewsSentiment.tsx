// import { useEffect, useState } from "react";
// import { ExternalLink, TrendingUp, TrendingDown, Minus } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Progress } from "@/components/ui/progress";
// import { getSmartNews } from "@/services/newsService";

// type Sentiment = "positive" | "neutral" | "negative";

// export const NewsSentiment = ({ className }: { className?: string }) => {
//   const [news, setNews] = useState<any[]>([]);
//   const ticker = "INFY";

//   useEffect(() => {
//     const loadNews = async () => {
//       const data = await getSmartNews(ticker);
//       setNews(data || []);
//     };
//     loadNews();
//   }, []);

//   const sentimentConfig = {
//     positive: { color: "text-positive", bg: "bg-positive/10", border: "border-positive/30", icon: TrendingUp },
//     neutral: { color: "text-warning", bg: "bg-warning/10", border: "border-warning/30", icon: Minus },
//     negative: { color: "text-negative", bg: "bg-negative/10", border: "border-negative/30", icon: TrendingDown },
//   };

//   // lightweight sentiment detection
// const detectSentiment = (title: string): Sentiment => {
//   const t = title.toLowerCase();

//   if (
//     t.includes("growth") ||
//     t.includes("beats") ||
//     t.includes("surge") ||
//     t.includes("record") ||
//     t.includes("profit")
//   ) return "positive";

//   if (
//     t.includes("fall") ||
//     t.includes("risk") ||
//     t.includes("loss") ||
//     t.includes("decline") ||
//     t.includes("cut")
//   ) return "negative";

//   return "neutral";
// };

// // attach sentiment
// const enrichedNews = news.map(n => ({
//   ...n,
//   sentiment: n.sentiment || detectSentiment(n.title),
// }));

// const sentimentCounts = enrichedNews.reduce(
//   (acc, item) => {
//     acc[item.sentiment]++;
//     return acc;
//   },
//   { positive: 0, neutral: 0, negative: 0 }
// );

// const total = enrichedNews.length || 1;
// const score = ((sentimentCounts.positive - sentimentCounts.negative) / total).toFixed(2);


//   return (
//     <div className={cn("glass-card p-6", className)}>
//       <h3 className="text-lg font-semibold mb-4">Live News & Sentiment</h3>

//       <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
//         <ScrollArea className="h-[320px] pr-4">
//           <div className="space-y-3">
//             {news.map((item, i) => {
//               const s: Sentiment = item.sentiment || "neutral";
//               const cfg = sentimentConfig[s];
//               const Icon = cfg.icon;

//               return (
//                 <a
//                   key={i}
//                   href={item.url}
//                   target="_blank"
//                   className={cn("block rounded-lg border p-4 hover:bg-secondary/40", cfg.border)}
//                 >
//                   <div className="flex justify-between gap-3">
//                     <div>
//                       <h4 className="font-medium">{item.title}</h4>
//                       <p className="text-xs text-muted-foreground">
//                         {item.source?.name} • {new Date(item.publishedAt).toLocaleString()}
//                       </p>
//                     </div>
//                     <Badge className={cn(cfg.color, cfg.bg)}>
//                       <Icon className="h-3 w-3 mr-1" /> {s}
//                     </Badge>
//                   </div>
//                 </a>
//               );
//             })}
//           </div>
//         </ScrollArea>

//         <div>
//           <p className="text-sm text-muted-foreground mb-2">Overall Score</p>
//           <div className="text-3xl font-bold text-positive">
//             {parseFloat(score) > 0 ? "+" : ""}
//             {score}
//           </div>

//           <div className="mt-4 space-y-2">
//             {(["positive", "neutral", "negative"] as const).map((s) => (
//               <Progress
//                 key={s}
//                 value={(sentimentCounts[s] / total) * 100}
//                 className="h-2"
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// import { useEffect, useState } from "react";
// import { TrendingUp, TrendingDown, Minus } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Badge } from "@/components/ui/badge";
// import { ScrollArea } from "@/components/ui/scroll-area";
// import { Progress } from "@/components/ui/progress";
// import { getSmartNews } from "@/services/newsService";

// type Sentiment = "positive" | "neutral" | "negative";

// interface NewsSentimentProps {
//   ticker: string;
//   className?: string;
// }

// export const NewsSentiment = ({ ticker, className }: NewsSentimentProps) => {
//   const [news, setNews] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   // ✅ FETCH
//   useEffect(() => {
//     const loadNews = async () => {
//       try {
//         setLoading(true);
//         const data = await getSmartNews(ticker);
//         setNews(data || []);
//       } catch (err) {
//         console.error("News error:", err);
//         setNews([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (ticker) loadNews();
//   }, [ticker]);

//   // 🧠 lightweight sentiment detection
//   const detectSentiment = (title?: string): Sentiment => {
//     if (!title) return "neutral";
//     const t = title.toLowerCase();

//     if (/growth|beats|surge|record|profit|up|rally/.test(t)) return "positive";
//     if (/fall|risk|loss|decline|cut|drop|warn/.test(t)) return "negative";
//     return "neutral";
//   };

//   // ✅ enrich safely
//   const enrichedNews = news.map((n: any) => ({
//     ...n,
//     sentiment: n.sentiment || detectSentiment(n.title),
//   }));

//   // 📊 SENTIMENT MATH
//   const sentimentCounts = enrichedNews.reduce(
//     (acc, item) => {
//       acc[item.sentiment]++;
//       return acc;
//     },
//     { positive: 0, neutral: 0, negative: 0 }
//   );

//   const total = enrichedNews.length || 1;
//   const score = (
//     (sentimentCounts.positive - sentimentCounts.negative) /
//     total
//   ).toFixed(2);

//   const sentimentConfig = {
//     positive: {
//       color: "text-positive",
//       bg: "bg-positive/10",
//       border: "border-positive/30",
//       icon: TrendingUp,
//     },
//     neutral: {
//       color: "text-warning",
//       bg: "bg-warning/10",
//       border: "border-warning/30",
//       icon: Minus,
//     },
//     negative: {
//       color: "text-negative",
//       bg: "bg-negative/10",
//       border: "border-negative/30",
//       icon: TrendingDown,
//     },
//   };

//   // 🟡 LOADING STATE
//   if (loading) {
//     return (
//       <div className="glass-card p-6 text-muted-foreground">
//         Loading live news...
//       </div>
//     );
//   }

//   // 🔴 EMPTY STATE
//   if (!enrichedNews.length) {
//     return (
//       <div className="glass-card p-6 text-muted-foreground">
//         No news available for {ticker}
//       </div>
//     );
//   }

//   return (
//     <div className={cn("glass-card p-6", className)}>
//       <h3 className="text-lg font-semibold mb-4">
//         Live News & Sentiment — {ticker}
//       </h3>

//       <div className="grid gap-6 lg:grid-cols-[1fr_300px]">
//         {/* NEWS */}
//         <ScrollArea className="h-[320px] pr-4">
//           <div className="space-y-3">
//             {enrichedNews.map((item, i) => {
//               const s: Sentiment = item.sentiment;
//               const cfg = sentimentConfig[s];
//               const Icon = cfg.icon;

//               return (
//                 <a
//                   key={item.url || i}
//                   href={item.url}
//                   target="_blank"
//                   rel="noopener noreferrer" // ✅ security fix
//                   className={cn(
//                     "block rounded-lg border p-4 hover:bg-secondary/40 transition",
//                     cfg.border
//                   )}
//                 >
//                   <div className="flex justify-between gap-3">
//                     <div>
//                       <h4 className="font-medium">{item.title}</h4>
//                       <p className="text-xs text-muted-foreground">
//                         {item.source?.name || "Unknown"} •{" "}
//                         {item.publishedAt
//                           ? new Date(item.publishedAt).toLocaleString()
//                           : "Unknown time"}
//                       </p>
//                     </div>
//                     <Badge className={cn(cfg.color, cfg.bg)}>
//                       <Icon className="h-3 w-3 mr-1" /> {s}
//                     </Badge>
//                   </div>
//                 </a>
//               );
//             })}
//           </div>
//         </ScrollArea>

//         {/* SCORE */}
//         <div>
//           <p className="text-sm text-muted-foreground mb-2">Overall Score</p>
//           <div className="text-3xl font-bold text-positive">
//             {parseFloat(score) > 0 ? "+" : ""}
//             {score}
//           </div>

//           <div className="mt-4 space-y-2">
//             {(["positive", "neutral", "negative"] as const).map((s) => (
//               <Progress
//                 key={s}
//                 value={(sentimentCounts[s] / total) * 100}
//                 className="h-2"
//               />
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
import { useEffect, useState } from "react";
import { TrendingUp, MessageSquare, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getSmartNews } from "@/services/newsService";

export const NewsSentiment = ({ ticker = "AAPL", className }: { ticker?: string; className?: string }) => {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true);
        // Ensure this service is returning data that matches the keys below
        const data = await getSmartNews(ticker);
        setNews(data || []);
      } catch (err) {
        console.error("News Widget Error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadNews();
  }, [ticker]);

  if (loading) {
    return (
      <div className={cn("p-6 border border-white/10 rounded-xl bg-black/20 h-[300px] flex items-center justify-center", className)}>
        <div className="flex flex-col items-center gap-2">
          <div className="h-5 w-5 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
          <p className="text-[10px] uppercase tracking-widest text-muted-foreground">Aggregating News...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("border border-white/10 rounded-xl bg-black/20 overflow-hidden flex flex-col", className)}>
      {/* Header */}
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
        <h3 className="text-sm font-semibold flex items-center gap-2 text-white/90">
          <MessageSquare className="h-4 w-4 text-blue-400" /> {ticker} Intelligence
        </h3>
        <Badge variant="outline" className="text-[9px] uppercase tracking-tighter bg-blue-500/10 text-blue-400 border-blue-500/20">
          Live Feed
        </Badge>
      </div>

      <ScrollArea className="h-[250px]">
        <div className="p-4 space-y-3">
          {news.length > 0 ? (
            news.map((item, i) => (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group block p-3 rounded-lg border border-white/5 bg-white/[0.01] hover:bg-white/[0.04] transition-all duration-200"
              >
                <div className="flex justify-between items-start gap-3">
                  <h4 className="text-[12px] font-medium leading-snug text-white/80 group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h4>
                  <ExternalLink className="h-3 w-3 mt-1 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <div className="flex justify-between items-center mt-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-muted-foreground">
                      {item.source?.name || "Market News"}
                    </span>
                    <span className="text-[10px] text-white/20">•</span>
                    <span className="text-[10px] text-muted-foreground">
                      {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : "Recent"}
                    </span>
                  </div>
                  
                  {/* Logic for sentiment badge - using lowercase 'sentiment' if your API provides it */}
                  <Badge 
                    className={cn(
                      "text-[8px] px-1.5 py-0 h-4 uppercase font-black",
                      item.sentiment === "positive" ? "bg-green-500/20 text-green-400" : 
                      item.sentiment === "negative" ? "bg-red-500/20 text-red-400" : 
                      "bg-white/5 text-muted-foreground"
                    )}
                  >
                    {item.sentiment || "Neutral"}
                  </Badge>
                </div>
              </a>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center py-10 opacity-40">
              <TrendingUp className="h-8 w-8 mb-2 stroke-1" />
              <p className="text-[10px] uppercase tracking-widest text-center">No recent headlines found for {ticker}</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};