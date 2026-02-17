// import { useState } from "react";
// import { Search, TrendingUp, TrendingDown, Building2 } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// type Signal = "buy" | "hold" | "sell";
// type RiskLevel = "low" | "medium" | "high";

// interface Stock {
//   ticker: string;
//   companyName: string;
//   sector: string;
//   currentPrice: number;
//   dailyChange: number;
//   dailyChangePercent: number;
//   recommendation: Signal;
//   confidence: number;
//   riskLevel: RiskLevel;
// }

// const popularStocks: Stock[] = [
//   {
//     ticker: "INFY",
//     companyName: "Infosys Limited",
//     sector: "Information Technology",
//     currentPrice: 1847.5,
//     dailyChange: 23.45,
//     dailyChangePercent: 1.29,
//     recommendation: "buy",
//     confidence: 78,
//     riskLevel: "medium",
//   },
//   {
//     ticker: "TCS",
//     companyName: "Tata Consultancy Services",
//     sector: "Information Technology",
//     currentPrice: 3892.15,
//     dailyChange: -12.3,
//     dailyChangePercent: -0.31,
//     recommendation: "hold",
//     confidence: 62,
//     riskLevel: "low",
//   },
//   {
//     ticker: "RELIANCE",
//     companyName: "Reliance Industries",
//     sector: "Energy",
//     currentPrice: 2456.8,
//     dailyChange: 45.2,
//     dailyChangePercent: 1.88,
//     recommendation: "buy",
//     confidence: 82,
//     riskLevel: "low",
//   },
//   {
//     ticker: "HDFC",
//     companyName: "HDFC Bank",
//     sector: "Banking",
//     currentPrice: 1678.35,
//     dailyChange: -8.9,
//     dailyChangePercent: -0.53,
//     recommendation: "hold",
//     confidence: 65,
//     riskLevel: "medium",
//   },
// ];

// const StockAnalysis = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedStock, setSelectedStock] = useState<Stock>(popularStocks[0]);

//   const signalConfig = {
//     buy: { className: "signal-buy" },
//     hold: { className: "signal-hold" },
//     sell: { className: "signal-sell" },
//   };

//   return (
//     <div className="space-y-6 animate-fade-in">
//       {/* Header with Search */}
//       <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight">Stock Analysis</h1>
//           <p className="text-muted-foreground">
//             Deep dive analysis with AI-powered insights
//           </p>
//         </div>
//         <div className="relative w-full md:w-80">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             placeholder="Search by ticker or company..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-9"
//           />
//         </div>
//       </div>

//       {/* Quick Select */}
//       <div className="flex flex-wrap gap-2">
//         <span className="text-sm text-muted-foreground py-2">Popular:</span>
//         {popularStocks.map((stock) => {
//           const isSelected = selectedStock.ticker === stock.ticker;
//           const isPositive = stock.dailyChange >= 0;
//           return (
//             <Button
//               key={stock.ticker}
//               variant={isSelected ? "default" : "outline"}
//               size="sm"
//               onClick={() => setSelectedStock(stock)}
//               className="gap-2"
//             >
//               <span className="font-mono">{stock.ticker}</span>
//               <span
//                 className={cn(
//                   "text-xs font-mono",
//                   isPositive ? "text-positive" : "text-negative",
//                   isSelected && "text-primary-foreground"
//                 )}
//               >
//                 {isPositive ? "+" : ""}
//                 {stock.dailyChangePercent.toFixed(2)}%
//               </span>
//             </Button>
//           );
//         })}
//       </div>

//       {/* Stock Summary Card */}
//       <StockSummaryCard {...selectedStock} />

//       {/* Charts and Indicators */}
//       <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
//         <PriceChart />
//         <TechnicalIndicators />
//       </div>

//       {/* News & Sentiment */}
//       <NewsSentiment />

//       {/* Agent Reasoning */}
//       <AgentReasoningPanel />
//     </div>
//   );
// };

// export default StockAnalysis;
// "use client";

// import { useState, useEffect } from "react";
// import { Search } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { stockService, MarketSnapshot } from "@/services/stockService";

// // Sub-components
// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// const popularTickers = ["INFY", "TCS", "RELIANCE", "HDFC", "AAPL"];

// const StockAnalysis = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedTicker, setSelectedTicker] = useState("AAPL");
  
//   // Real Data State
//   const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
//   const [history, setHistory] = useState<MarketSnapshot[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Fetch data whenever selectedTicker changes
//   useEffect(() => {
//     async function loadStockData() {
//       try {
//         setLoading(true);
//         // Use parallel fetching for speed
//         const [latest, series] = await Promise.all([
//           stockService.getLatestSnapshot(selectedTicker),
//           stockService.getHistory(selectedTicker)
//         ]);

//         if (latest) {
//           setSnapshot(latest);
//           setHistory(series || []);
//         }
//       } catch (error) {
//         console.error("Failed to load analysis data:", error);
//       } finally {
//         setLoading(false);
//       }
//     }

//     loadStockData();
//   }, [selectedTicker]);

//   // Handler for search
//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       setSelectedTicker(searchQuery.toUpperCase());
//     }
//   };

//   return (
//     <div className="space-y-6 animate-fade-in p-6 bg-black min-h-screen text-white">
//       {/* Header with Search */}
//       <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold tracking-tight italic">Stock Analysis</h1>
//           <p className="text-muted-foreground text-sm">
//             Deep dive analysis with AI-powered insights
//           </p>
//         </div>
//         <form onSubmit={handleSearch} className="relative w-full md:w-80">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             placeholder="Search ticker (e.g. INFY)..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-9 bg-white/5 border-white/10"
//           />
//         </form>
//       </div>

//       {/* Quick Select Buttons */}
//       <div className="flex flex-wrap gap-2 items-center">
//         <span className="text-xs text-muted-foreground uppercase tracking-widest">Popular:</span>
//         {popularTickers.map((ticker) => (
//           <Button
//             key={ticker}
//             variant={selectedTicker === ticker ? "default" : "outline"}
//             size="sm"
//             onClick={() => setSelectedTicker(ticker)}
//             className={cn(
//               "font-mono text-xs",
//               selectedTicker === ticker ? "bg-blue-600" : "border-white/10"
//             )}
//           >
//             {ticker}
//           </Button>
//         ))}
//       </div>

//       {/* Conditional Rendering based on Loading/Data */}
//       {loading ? (
//         <div className="h-[400px] flex flex-col items-center justify-center border border-white/5 rounded-xl bg-white/[0.02]">
//           <div className="h-8 w-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4" />
//           <p className="text-xs text-muted-foreground animate-pulse">ANALYZING {selectedTicker}...</p>
//         </div>
//       ) : snapshot ? (
//         <>
//           {/* Real Stock Summary */}
//           <StockSummaryCard snapshot={snapshot} />

//           {/* Charts and Indicators */}
//           <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
//             <PriceChart data={history} ticker={selectedTicker} />
//             <TechnicalIndicators snapshot={snapshot} />
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             <NewsSentiment ticker={selectedTicker} />
//             <AgentReasoningPanel ticker={selectedTicker} />
//           </div>
//         </>
//       ) : (
//         <div className="h-[400px] flex items-center justify-center border border-red-500/20 rounded-xl bg-red-500/5">
//           <p className="text-red-400 font-mono text-sm uppercase">No data found for {selectedTicker}</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StockAnalysis;
// "use client";

// import { useState, useEffect } from "react";
// import { Search, TrendingUp } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { stockService, MarketSnapshot } from "@/services/stockService";

// // Dashboard Components
// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// const StockAnalysis = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedTicker, setSelectedTicker] = useState("AAPL");
//   const [recommendations, setRecommendations] = useState<MarketSnapshot[]>([]);
  
//   const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
//   const [history, setHistory] = useState<MarketSnapshot[]>([]);
//   const [loading, setLoading] = useState(true);

//   // 1. Initial Load: Fetch Top 6 Recommendations
//   useEffect(() => {
//     async function loadRecommendations() {
//       try {
//         const topPicks = await stockService.getTopRecommendations(6);
//         setRecommendations(topPicks);
        
//         // Optionally set the first recommendation as the default selected stock
//         if (topPicks.length > 0 && selectedTicker === "AAPL") {
//           setSelectedTicker(topPicks[0].Ticker);
//         }
//       } catch (err) {
//         console.error("Failed to load recommendations:", err);
//       }
//     }
//     loadRecommendations();
//   }, []);

//   // 2. Fetch specific stock data whenever selectedTicker changes
//   useEffect(() => {
//     async function loadStockData() {
//       try {
//         setLoading(true);
//         const [latest, series] = await Promise.all([
//           stockService.getLatestSnapshot(selectedTicker),
//           stockService.getHistory(selectedTicker)
//         ]);

//         if (latest) {
//           // Compatibility mapping for older components expecting 'updated_at'
//           const processedLatest = {
//             ...latest,
//             updated_at: (latest as any).Date || (latest as any).updated_at
//           };
//           setSnapshot(processedLatest as any);
//           setHistory(series || []);
//         } else {
//           setSnapshot(null);
//         }
//       } catch (error) {
//         console.error("Failed to load analysis data:", error);
//         setSnapshot(null);
//       } finally {
//         setLoading(false);
//       }
//     }
//     loadStockData();
//   }, [selectedTicker]);

//   const handleSearch = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (searchQuery.trim()) {
//       setSelectedTicker(searchQuery.toUpperCase());
//       setSearchQuery("");
//     }
//   };

//   return (
//     <div className="space-y-6 animate-fade-in p-6 bg-black min-h-screen text-white">
//       {/* Header & Search */}
//       <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <div>
//           <h1 className="text-2xl font-black tracking-tighter uppercase italic">Agentic//Stock Analysis</h1>
//           <p className="text-muted-foreground text-[10px] uppercase tracking-widest opacity-60">
//             2026 Intelligence Engine • Top 1% Filter Active
//           </p>
//         </div>
//         <form onSubmit={handleSearch} className="relative w-full md:w-80">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input
//             placeholder="Search 100+ Tickers..."
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-9 bg-white/5 border-white/10 text-xs font-mono focus:ring-blue-500"
//           />
//         </form>
//       </div>

//       {/* Dynamic Recommendation Bar (Now shows 5-6 items) */}
//       <div className="flex flex-wrap gap-2 items-center bg-blue-500/5 p-3 rounded-xl border border-blue-500/10">
//         <div className="flex items-center gap-2 mr-2">
//           <TrendingUp className="h-3 w-3 text-blue-400" />
//           <span className="text-[10px] text-blue-400 font-bold uppercase tracking-tighter">AI Top Picks:</span>
//         </div>
//         {recommendations.length > 0 ? (
//           recommendations.map((rec) => (
//             <Button
//               key={rec.Ticker}
//               variant="ghost"
//               size="sm"
//               onClick={() => setSelectedTicker(rec.Ticker)}
//               className={cn(
//                 "text-[10px] font-mono h-7 px-3 transition-all border border-transparent",
//                 selectedTicker === rec.Ticker 
//                   ? "bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
//                   : "text-muted-foreground hover:bg-white/5 hover:border-white/10"
//               )}
//             >
//               {rec.Ticker} 
//               <span className="ml-1 opacity-50 text-[8px]">
//                 {Math.round((rec.ML_Confidence || 0) * 100)}%
//               </span>
//             </Button>
//           ))
//         ) : (
//           <span className="text-[10px] text-muted-foreground animate-pulse italic">Scanning markets...</span>
//         )}
//       </div>

//       {/* Main Content Area */}
//       {loading ? (
//         <div className="h-[500px] flex flex-col items-center justify-center border border-white/5 rounded-2xl bg-white/[0.01]">
//           <div className="h-8 w-8 border-2 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4" />
//           <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-blue-400">Re-Calculating {selectedTicker}...</p>
//         </div>
//       ) : snapshot ? (
//         <>
//           <StockSummaryCard snapshot={snapshot} />
          
//           <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
//             <PriceChart data={history} ticker={selectedTicker} />
//             <TechnicalIndicators snapshot={snapshot} />
//           </div>

//           <div className="grid md:grid-cols-2 gap-6">
//             <NewsSentiment ticker={selectedTicker} />
//             <AgentReasoningPanel ticker={selectedTicker} />
//           </div>
//         </>
//       ) : (
//         <div className="h-[400px] flex items-center justify-center border border-red-500/10 rounded-2xl bg-red-500/5">
//           <p className="text-red-500 font-mono text-[10px] uppercase tracking-widest">
//             Ticker {selectedTicker} Not Tracked by Agent in current regime
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default StockAnalysis;

// "use client";

// import { useState, useEffect } from "react";
// import { Search, TrendingUp, Star } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { stockService, MarketSnapshot } from "@/services/stockService";

// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// const StockAnalysis = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [selectedTicker, setSelectedTicker] = useState("AAPL");
//   const [recommendations, setRecommendations] = useState<MarketSnapshot[]>([]);
//   const [allStocks, setAllStocks] = useState<MarketSnapshot[]>([]);
//   const [watchlist, setWatchlist] = useState<string[]>(() => {
//     if (typeof window !== 'undefined') {
//       const saved = localStorage.getItem("user_watchlist");
//       return saved ? JSON.parse(saved) : [];
//     }
//     return [];
//   });
  
//   const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
//   const [history, setHistory] = useState<MarketSnapshot[]>([]);
//   const [loading, setLoading] = useState(true);

//   // Load Data on Mount
//   useEffect(() => {
//     async function init() {
//       const [topPicks, alphabetical] = await Promise.all([
//         stockService.getTopRecommendations(6),
//         stockService.getAllAlphabetical()
//       ]);
//       setRecommendations(topPicks);
//       setAllStocks(alphabetical);
//       if (topPicks.length > 0) setSelectedTicker(topPicks[0].Ticker);
//     }
//     init();
//   }, []);

//   // Fetch specific stock data
//   useEffect(() => {
//     async function loadStockData() {
//       try {
//         setLoading(true);
//         const [latest, series] = await Promise.all([
//           stockService.getLatestSnapshot(selectedTicker),
//           stockService.getHistory(selectedTicker)
//         ]);
//         if (latest) {
//           const processed = { ...latest, updated_at: (latest as any).Date || (latest as any).updated_at };
//           setSnapshot(processed as any);
//           setHistory(series || []);
//         }
//       } catch (error) { console.error(error); } finally { setLoading(false); }
//     }
//     loadStockData();
//   }, [selectedTicker]);

//   const toggleWatchlist = (e: React.MouseEvent, ticker: string) => {
//     e.stopPropagation(); // Card click handle na ho jaye
//     const updated = watchlist.includes(ticker)
//       ? watchlist.filter(t => t !== ticker)
//       : [...watchlist, ticker];
//     setWatchlist(updated);
//     localStorage.setItem("user_watchlist", JSON.stringify(updated));
//   };

//   return (
//     <div className="space-y-6 p-6 bg-black min-h-screen text-white">
//       {/* Header */}
//       <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//         <h1 className="text-2xl font-black italic uppercase">Agentic//Analysis</h1>
//         <form onSubmit={(e) => { e.preventDefault(); setSelectedTicker(searchQuery.toUpperCase()); }} className="relative w-full md:w-80">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input 
//             placeholder="Search Ticker..." 
//             value={searchQuery} 
//             onChange={(e) => setSearchQuery(e.target.value)}
//             className="pl-9 bg-white/5 border-white/10 font-mono text-xs" 
//           />
//         </form>
//       </div>

//       {/* Top Recommendations Bar */}
//       <div className="flex flex-wrap gap-2 items-center bg-blue-500/5 p-3 rounded-xl border border-blue-500/10">
//         <span className="text-[10px] text-blue-400 font-bold uppercase mr-2 flex items-center gap-1">
//           <TrendingUp className="h-3 w-3" /> Top Picks:
//         </span>
//         {recommendations.map((rec) => (
//           <Button
//             key={rec.Ticker}
//             variant="ghost"
//             size="sm"
//             onClick={() => setSelectedTicker(rec.Ticker)}
//             className={cn("text-[10px] font-mono h-7", selectedTicker === rec.Ticker ? "bg-blue-600 text-white" : "text-muted-foreground")}
//           >
//             {rec.Ticker} <span className="ml-1 opacity-50">{Math.round(rec.ML_Confidence * 100)}%</span>
//           </Button>
//         ))}
//       </div>

//       {/* Dashboard Section */}
//       {loading ? (
//         <div className="h-[300px] flex items-center justify-center">Analyzing...</div>
//       ) : snapshot ? (
//         <div className="space-y-6">
//           <StockSummaryCard snapshot={snapshot} />
//           <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
//             <PriceChart data={history} ticker={selectedTicker} />
//             <TechnicalIndicators snapshot={snapshot} />
//           </div>
//         </div>
//       ) : null}

//       {/* NEW: All Companies List (A-Z) */}
//       <div className="space-y-4 pt-10 border-t border-white/10">
//         <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">Market Directory (A-Z)</h2>
//         <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
//           {allStocks.map((stock) => {
//             const isWatched = watchlist.includes(stock.Ticker);
//             return (
//               <div 
//                 key={stock.Ticker}
//                 onClick={() => setSelectedTicker(stock.Ticker)}
//                 className={cn(
//                   "p-3 rounded-xl border transition-all cursor-pointer relative group",
//                   selectedTicker === stock.Ticker ? "bg-blue-600/10 border-blue-500" : "bg-white/5 border-white/5 hover:border-white/20"
//                 )}
//               >
//                 <button 
//                   onClick={(e) => toggleWatchlist(e, stock.Ticker)}
//                   className="absolute top-2 right-2 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity"
//                 >
//                   <Star className={cn("h-3 w-3", isWatched ? "fill-yellow-500 text-yellow-500" : "text-gray-500")} />
//                 </button>
//                 <div className="text-xs font-bold font-mono">{stock.Ticker}</div>
//                 <div className="text-[9px] text-muted-foreground uppercase truncate">{stock.Market_Regime}</div>
//                 <div className="mt-1 text-[9px] font-bold text-blue-400">{Math.round(stock.ML_Confidence * 100)}% Conf.</div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StockAnalysis;


"use client";

import { useState, useEffect } from "react";
import { Search, TrendingUp, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { stockService, MarketSnapshot } from "@/services/stockService";

// Sub-components
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

const StockAnalysis = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTicker, setSelectedTicker] = useState(""); // Start empty
  const [recommendations, setRecommendations] = useState<MarketSnapshot[]>([]);
  const [allStocks, setAllStocks] = useState<MarketSnapshot[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  
  const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
  const [history, setHistory] = useState<MarketSnapshot[]>([]);
  const [loading, setLoading] = useState(true);

  // Load Watchlist and Initial Data
  useEffect(() => {
    const saved = localStorage.getItem("user_watchlist");
    if (saved) setWatchlist(JSON.parse(saved));

    async function initLoad() {
      const [topPicks, fullList] = await Promise.all([
        stockService.getTopRecommendations(6),
        stockService.getAllAlphabetical()
      ]);
      
      setRecommendations(topPicks);
      setAllStocks(fullList);

      // Auto-select the first best stock if nothing is selected
      if (topPicks.length > 0) {
        setSelectedTicker(topPicks[0].Ticker);
      } else if (fullList.length > 0) {
        setSelectedTicker(fullList[0].Ticker);
      }
    }
    initLoad();
  }, []);

  // Fetch data for the selected stock
  useEffect(() => {
    if (!selectedTicker) return;

    async function loadData() {
      setLoading(true);
      const [latest, series] = await Promise.all([
        stockService.getLatestSnapshot(selectedTicker),
        stockService.getHistory(selectedTicker)
      ]);
      
      if (latest) {
        const processed = { 
          ...latest, 
          updated_at: (latest as any).Date || new Date().toISOString() 
        };
        setSnapshot(processed as any);
        setHistory(series || []);
      }
      setLoading(false);
    }
    loadData();
  }, [selectedTicker]);

  const toggleWatchlist = (e: React.MouseEvent, ticker: string) => {
    e.stopPropagation();
    const updated = watchlist.includes(ticker)
      ? watchlist.filter(t => t !== ticker)
      : [...watchlist, ticker];
    setWatchlist(updated);
    localStorage.setItem("user_watchlist", JSON.stringify(updated));
  };

  return (
    <div className="space-y-6 p-6 bg-black min-h-screen text-white">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-black italic uppercase tracking-tighter text-blue-500">
          Agentic//Stock Terminal
        </h1>
        <form 
          onSubmit={(e) => { e.preventDefault(); setSelectedTicker(searchQuery.toUpperCase()); }} 
          className="relative w-full md:w-80"
        >
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input 
            placeholder="Search Ticker (e.g. RELIANCE)..." 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 bg-white/5 border-white/10 font-mono text-xs focus:border-blue-500" 
          />
        </form>
      </div>

      {/* 1. TOP PICKS BAR (Dynamic from DB) */}
      <div className="flex flex-wrap gap-2 items-center bg-blue-500/5 p-3 rounded-xl border border-blue-500/10">
        <span className="text-[10px] text-blue-400 font-bold uppercase mr-2 flex items-center gap-1">
          <TrendingUp className="h-3 w-3" /> Best Picks:
        </span>
        {recommendations.length > 0 ? recommendations.map((rec) => (
          <Button
            key={rec.Ticker}
            variant="ghost"
            size="sm"
            onClick={() => setSelectedTicker(rec.Ticker)}
            className={cn(
              "text-[10px] font-mono h-7 px-3", 
              selectedTicker === rec.Ticker ? "bg-blue-600 text-white" : "text-muted-foreground hover:bg-white/5"
            )}
          >
            {rec.Ticker} <span className="ml-1 opacity-40">{Math.round(rec.ML_Confidence * 100)}%</span>
          </Button>
        )) : <span className="text-[10px] opacity-30 italic">No recommendations found...</span>}
      </div>

      {/* Main Analysis Display */}
      {loading ? (
        <div className="h-[400px] flex items-center justify-center font-mono text-xs animate-pulse text-blue-500">
          GENERATE_INSIGHTS_PROMPT_WAIT...
        </div>
      ) : snapshot ? (
        <div className="space-y-6 animate-in fade-in duration-500">
          <StockSummaryCard snapshot={snapshot} />
          <div className="grid gap-6 lg:grid-cols-[1fr_400px]">
            <PriceChart data={history} ticker={selectedTicker} />
            <TechnicalIndicators snapshot={snapshot} />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <NewsSentiment ticker={selectedTicker} />
            <AgentReasoningPanel ticker={selectedTicker} />
          </div>
        </div>
      ) : (
        <div className="h-[200px] flex items-center justify-center border border-dashed border-white/10 rounded-xl">
          <p className="text-xs text-muted-foreground font-mono italic">Select a ticker from the directory below to analyze.</p>
        </div>
      )}

      {/* 2. FULL DIRECTORY (A-Z with Star) */}
      <div className="space-y-4 pt-10 border-t border-white/10">
        <div className="flex items-center justify-between">
          <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">Market Directory (A-Z)</h2>
          <span className="text-[10px] font-mono text-blue-500 bg-blue-500/10 px-2 py-0.5 rounded">
            TOTAL: {allStocks.length} ASSETS
          </span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {allStocks.map((stock) => {
            const isWatched = watchlist.includes(stock.Ticker);
            return (
              <div 
                key={stock.Ticker}
                onClick={() => setSelectedTicker(stock.Ticker)}
                className={cn(
                  "p-3 rounded-xl border transition-all cursor-pointer relative group",
                  selectedTicker === stock.Ticker 
                    ? "bg-blue-600/10 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.1)]" 
                    : "bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]"
                )}
              >
                <button 
                  onClick={(e) => toggleWatchlist(e, stock.Ticker)}
                  className="absolute top-2 right-2 z-10"
                >
                  <Star className={cn("h-3 w-3 transition-colors", isWatched ? "fill-yellow-500 text-yellow-500" : "text-white/10 hover:text-white/30")} />
                </button>
                <div className="text-xs font-bold font-mono">{stock.Ticker}</div>
                <div className="text-[9px] text-muted-foreground uppercase truncate mb-1">
                  {stock.Market_Regime || 'N/A'}
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div 
                    className="bg-blue-500 h-full" 
                    style={{ width: `${(stock.ML_Confidence || 0) * 100}%` }} 
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StockAnalysis;