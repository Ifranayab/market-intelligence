// import { TrendingUp, TrendingDown, Minus, Activity, BarChart3, Zap } from "lucide-react";
// import { cn } from "@/lib/utils";
// import { MarketSnapshot } from "@/services/stockService";

// interface Props {
//   snapshot: MarketSnapshot;
//   className?: string;
// }

// export const TechnicalIndicators = ({ snapshot, className }: Props) => {
//   // -------- SIGNAL LOGIC ----------
//   const trendBullish = snapshot.MA_20 > snapshot.MA_50;

//   const momentumBullish = snapshot.Close > snapshot.MA_20;
//   const rsi = snapshot.RSI_14;

//   const indicators = [
//     {
//       name: "Trend Direction",
//       value: trendBullish ? "Upward" : "Downward",
//       signal: trendBullish ? "bullish" : "bearish",
//       icon: <TrendingUp className="h-4 w-4" />,
//       description: "MA20 vs MA50 alignment",

//     },
//     {
//       name: "RSI (14)",
//       value: rsi.toFixed(1),
//       signal: rsi > 70 ? "bearish" : rsi < 30 ? "bullish" : "neutral",
//       icon: <Activity className="h-4 w-4" />,
//       description: rsi > 70 ? "Overbought" : rsi < 30 ? "Oversold" : "Neutral zone",
//     },
//     {
//       name: "Momentum",
//       value: momentumBullish ? "Strong" : "Weak",
//       signal: momentumBullish ? "bullish" : "bearish",
//       icon: <TrendingUp className="h-4 w-4" />,
//       description: "Price vs MA20 momentum",
//     },
//     {
//       name: "Volatility",
//       value: "Medium",
//       signal: "neutral",
//       icon: <Zap className="h-4 w-4" />,
//       description: "Derived from recent price range",
//     },
//     {
//       name: "MA Alignment",
//       value: snapshot.MA_20 > snapshot.MA_50 ? "Bullish" : "Mixed",
//       signal: snapshot.MA_20 > snapshot.MA_50 ? "bullish" : "neutral",
//       icon: <BarChart3 className="h-4 w-4" />,
//       description: "Short vs mid-term moving averages",
//     },
//   ];

//   const signalConfig = {
//     bullish: {
//       color: "text-positive",
//       bg: "bg-positive/10",
//       border: "border-positive/20",
//       label: "Supportive",
//     },
//     neutral: {
//       color: "text-warning",
//       bg: "bg-warning/10",
//       border: "border-warning/20",
//       label: "Neutral",
//     },
//     bearish: {
//       color: "text-negative",
//       bg: "bg-negative/10",
//       border: "border-negative/20",
//       label: "Caution",
//     },
//   };

//   // Overall score
//   const bullishCount = indicators.filter(i => i.signal === "bullish").length;

//   return (
//     <div className={cn("glass-card p-6", className)}>
//       <div className="mb-4">
//         <h3 className="text-lg font-semibold">Technical Indicators</h3>
//         <p className="text-sm text-muted-foreground">Live AI-derived signals</p>
//       </div>

//       <div className="space-y-3">
//         {indicators.map((indicator, index) => {
//           const config = signalConfig[indicator.signal];
//           return (
//             <div
//               key={indicator.name}
//               className={cn(
//                 "flex items-center justify-between rounded-lg border p-4 hover:bg-secondary/50",
//                 config.border
//               )}
//             >
//               <div className="flex items-center gap-3">
//                 <div className={cn("rounded-lg p-2", config.bg, config.color)}>
//                   {indicator.icon}
//                 </div>
//                 <div>
//                   <p className="font-medium">{indicator.name}</p>
//                   <p className="text-xs text-muted-foreground">
//                     {indicator.description}
//                   </p>
//                 </div>
//               </div>

//               <div className="text-right">
//                 <p className={cn("font-mono font-semibold", config.color)}>
//                   {indicator.value}
//                 </p>
//                 <p className={cn("text-xs", config.color)}>{config.label}</p>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Overall Summary */}
//       <div className="mt-6 rounded-lg bg-positive/10 border border-positive/20 p-4">
//         <div className="flex justify-between">
//           <span className="font-semibold text-positive">
//             Overall Technical Signal
//           </span>
//           <span className="font-mono text-lg font-bold text-positive">
//             {bullishCount >= 3 ? "BULLISH" : "NEUTRAL"}
//           </span>
//         </div>
//         <p className="mt-2 text-sm text-muted-foreground">
//           {bullishCount} of 5 indicators supportive
//         </p>
//       </div>
//     </div>
//   );
// };
import { TrendingUp, Activity, BarChart3, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { MarketSnapshot } from "@/services/stockService";

export const TechnicalIndicators = ({ snapshot, className }: { snapshot: any; className?: string }) => {
  if (!snapshot) return null;

  // Use strictly lowercase keys
  const trendBullish = snapshot.MA_20 > snapshot.MA_50;
  const momentumBullish = snapshot.Close > snapshot.MA_20;
  const RSI = snapshot.RSI_14;

  const indicators = [
    {
      name: "Trend Direction",
      value: trendBullish ? "Upward" : "Downward",
      signal: trendBullish ? "bullish" : "bearish",
      icon: <TrendingUp className="h-4 w-4" />,
      description: "MA20 vs MA50 alignment",
    },
    {
      name: "RSI (14)",
      value: RSI?.toFixed(1) || "0.0",
      signal: RSI > 70 ? "bearish" : RSI < 30 ? "bullish" : "neutral",
      icon: <Activity className="h-4 w-4" />,
      description: RSI > 70 ? "Overbought" : RSI < 30 ? "Oversold" : "Neutral zone",
    },
    {
      name: "Momentum",
      value: momentumBullish ? "Strong" : "Weak",
      signal: momentumBullish ? "bullish" : "bearish",
      icon: <Zap className="h-4 w-4" />,
      description: "Price vs MA20 position",
    },
  ];

  const signalConfig: any = {
    bullish: { color: "text-green-400", bg: "bg-green-400/10", border: "border-green-400/20" },
    neutral: { color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/20" },
    bearish: { color: "text-red-400", bg: "bg-red-400/10", border: "border-red-400/20" },
  };

  return (
    <div className={cn("bg-white/5 border border-white/10 p-6 rounded-xl", className)}>
      <h3 className="text-lg font-semibold mb-6">Technical Indicators</h3>
      <div className="grid gap-3">
        {indicators.map((indicator) => {
          const config = signalConfig[indicator.signal];
          return (
            <div key={indicator.name} className={cn("flex items-center justify-between rounded-lg border p-3 bg-black/20", config.border)}>
              <div className="flex items-center gap-3">
                <div className={cn("rounded-md p-2", config.bg, config.color)}>{indicator.icon}</div>
                <div>
                  <p className="text-sm font-medium">{indicator.name}</p>
                  <p className="text-[10px] text-muted-foreground">{indicator.description}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={cn("font-mono text-sm font-bold", config.color)}>{indicator.value}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};