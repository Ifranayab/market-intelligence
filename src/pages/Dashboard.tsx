// import { useState, useEffect } from "react";
// import { stockService, MarketSnapshot } from "@/services/stockService";
// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// const Dashboard = () => {
//   const [ticker] = useState("AAPL");
//   const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
//   const [history, setHistory] = useState<MarketSnapshot[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     async function loadAllData() {
//       setLoading(true);
//       const [latest, series] = await Promise.all([
//         stockService.getLatestSnapshot(ticker),
//         stockService.getHistory(ticker)
//       ]);
//       setSnapshot(latest);
//       setHistory(series);
//       setLoading(false);
//     }
//     loadAllData();
//   }, [ticker]);

//   if (loading || !snapshot) return (
//     <div className="flex items-center justify-center h-screen bg-[#0a0c10] text-blue-500 font-mono">
//       <div className="animate-pulse tracking-tighter uppercase font-bold">Initializing Market Intelligence...</div>
//     </div>
//   );

//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-6 bg-[#0a0c10] min-h-screen text-white">
//       <header className="flex flex-col gap-1">
//         <h1 className="text-3xl font-bold tracking-tight">AgenticStock Analysis</h1>
//         <p className="text-muted-foreground text-sm uppercase tracking-widest opacity-60">Real-time DB Connection: Active</p>
//       </header>

//       {/* Hero Section */}
//       <StockSummaryCard snapshot={snapshot} />

// <div className="grid lg:grid-cols-[1fr_350px] gap-6">
//   <PriceChart data={history} ticker={ticker} />
//   <TechnicalIndicators snapshot={snapshot} />
// </div>

// <div className="grid lg:grid-cols-2 gap-6 mt-6">
//   <AgentReasoningPanel ticker={ticker} />

//   <NewsSentiment ticker={ticker} />
// </div>

//     </div>
//   );
// };

// export default Dashboard;
// "use client"; // Required if using Next.js App Router

// import { useState, useEffect } from "react";
// import { stockService, MarketSnapshot } from "@/services/stockService";
// import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
// import { PriceChart } from "@/components/dashboard/PriceChart";
// import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
// import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
// import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

// const Dashboard = () => {
//   const [ticker] = useState("AAPL"); 
//   const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
//   const [history, setHistory] = useState<MarketSnapshot[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     let isMounted = true; // Prevents state updates on unmounted component

//     async function loadAllData() {
//       try {
//         setLoading(true);
//         setError(null);

//         // Fetch latest data and history in parallel
//         const [latest, series] = await Promise.all([
//           stockService.getLatestSnapshot(ticker),
//           stockService.getHistory(ticker)
//         ]);

//         if (!isMounted) return;

//         if (!latest) {
//           setError(`Ticker "${ticker}" not found in market_intelligence table.`);
//         } else {
//           setSnapshot(latest);
//           setHistory(series || []);
//         }
//       } catch (err) {
//         console.error("Dashboard Load Error:", err);
//         if (isMounted) setError("Database connection failed. Check your Supabase keys.");
//       } finally {
//         if (isMounted) setLoading(false);
//       }
//     }

//     loadAllData();
//     return () => { isMounted = false; };
//   }, [ticker]);

//   // 1. Loading State (High-tech Terminal Style)
//   if (loading) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen bg-[#050505] text-blue-400 font-mono">
//         <div className="h-10 w-10 border-2 border-blue-400/20 border-t-blue-400 rounded-full animate-spin mb-4" />
//         <p className="animate-pulse tracking-[0.2em] text-[10px] uppercase">Syncing Market Data...</p>
//       </div>
//     );
//   }

//   // 2. Error State
//   if (error) {
//     return (
//       <div className="flex items-center justify-center h-screen bg-black text-red-500 font-mono p-4">
//         <div className="border border-red-500/20 p-8 rounded-2xl bg-red-500/5 max-w-md w-full text-center">
//           <p className="text-lg font-bold mb-2 uppercase tracking-tight">Access Denied</p>
//           <p className="text-xs opacity-60 mb-6">{error}</p>
//           <button 
//             onClick={() => window.location.reload()} 
//             className="w-full py-3 bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white transition-all rounded-lg text-xs font-bold uppercase"
//           >
//             Re-establish Link
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // 3. Main UI
//   return (
//     <div className="p-6 max-w-7xl mx-auto space-y-6 bg-black text-white min-h-screen selection:bg-blue-500/30">
//       <header className="flex justify-between items-center border-b border-white/5 pb-6">
//         <div>
//           <h1 className="text-2xl font-black tracking-tighter uppercase italic">Agentic//Stock</h1>
//           <div className="flex items-center gap-2 mt-1">
//             <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
//             <p className="text-[9px] text-muted-foreground uppercase tracking-[0.1em]">Supabase Live Stream: Active</p>
//           </div>
//         </div>
//         <div className="px-4 py-1 bg-white/5 border border-white/10 rounded-full">
//           <p className="text-sm font-mono font-bold text-blue-400">{ticker}</p>
//         </div>
//       </header>

//       {/* Hero Summary */}
//       <StockSummaryCard snapshot={snapshot} />

//       {/* Main Intelligence Grid */}
//       <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">
//         <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
//           <PriceChart data={history} ticker={ticker} />
//         </div>
//         <TechnicalIndicators snapshot={snapshot} />
//       </div>

//       {/* Secondary Insight Grid */}
//       <div className="grid lg:grid-cols-2 gap-6">
//         <AgentReasoningPanel ticker={ticker} />
//         <NewsSentiment ticker={ticker} />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
"use client";

import { useState, useEffect } from "react";
import { stockService, MarketSnapshot } from "@/services/stockService";
import { StockSummaryCard } from "@/components/dashboard/StockSummaryCard";
import { PriceChart } from "@/components/dashboard/PriceChart";
import { TechnicalIndicators } from "@/components/dashboard/TechnicalIndicators";
import { NewsSentiment } from "@/components/dashboard/NewsSentiment";
import { AgentReasoningPanel } from "@/components/dashboard/AgentReasoningPanel";

const Dashboard = () => {
  const [ticker] = useState("AAPL"); 
  const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(null);
  const [history, setHistory] = useState<MarketSnapshot[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadAllData() {
      try {
        setLoading(true);
        setError(null);

        const [latest, series] = await Promise.all([
          stockService.getLatestSnapshot(ticker),
          stockService.getHistory(ticker)
        ]);

        if (!isMounted) return;

        if (!latest) {
          setError(`Ticker "${ticker}" not found in database.`);
        } else {
          // --- THE REAL DATA MAPPING ---
          // 1. We look for the "Date" column from your dataset
          const dbDate = (latest as any).Date || (latest as any).created_at || new Date();

          const liveSnapshot = {
            ...latest,
            // We create 'updated_at' so the UI components don't crash
            updated_at: new Date(dbDate).toISOString(), 
          } as any; 

          setSnapshot(liveSnapshot);
          
          // 2. Map the history chart data
          const liveHistory = (series || []).map(point => ({
            ...point,
            // Use the "Date" column for the chart points too
            updated_at: new Date((point as any).Date || new Date()).toISOString()
          })) as any[];
          
          setHistory(liveHistory);
        }
      } catch (err) {
        console.error("Dashboard Load Error:", err);
        if (isMounted) setError("Database connection failed. Check your VITE_ keys.");
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadAllData();
    return () => { isMounted = false; };
  }, [ticker]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#050505] text-blue-400 font-mono">
        <div className="h-10 w-10 border-2 border-blue-400/20 border-t-blue-400 rounded-full animate-spin mb-4" />
        <p className="animate-pulse tracking-[0.2em] text-[10px] uppercase">Syncing Market Intelligence...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-red-500 font-mono p-4">
        <div className="border border-red-500/20 p-8 rounded-2xl bg-red-500/5 max-w-md w-full text-center">
          <p className="text-lg font-bold mb-2 uppercase tracking-tight">System Offline</p>
          <p className="text-[10px] opacity-60 mb-6">{error}</p>
          <button onClick={() => window.location.reload()} className="w-full py-3 bg-red-500/10 border border-red-500/50 text-red-500 rounded-lg text-xs font-bold uppercase hover:bg-red-500 hover:text-white transition-all">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-black text-white min-h-screen">
      <header className="flex justify-between items-center border-b border-white/5 pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Agentic//Stock</h1>
          <div className="flex items-center gap-2 mt-1">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
            <p className="text-[9px] text-muted-foreground uppercase tracking-[0.1em]">2026 Data Stream: Active</p>
          </div>
        </div>
        <div className="px-4 py-1 bg-white/5 border border-white/10 rounded-full text-blue-400 font-mono text-sm font-bold">
          {ticker}
        </div>
      </header>

      <StockSummaryCard snapshot={snapshot} />

      <div className="grid lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4">
          <PriceChart data={history} ticker={ticker} />
        </div>
        <TechnicalIndicators snapshot={snapshot} />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <AgentReasoningPanel ticker={ticker} />
        <NewsSentiment ticker={ticker} />
      </div>
    </div>
  );
};

export default Dashboard;