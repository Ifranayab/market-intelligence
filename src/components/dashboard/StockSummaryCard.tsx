
// import { MarketSnapshot } from "@/services/stockService";
// import { Badge } from "@/components/ui/badge";

// interface StockSummaryCardProps {
//   snapshot: MarketSnapshot;
// }

// export const StockSummaryCard = ({ snapshot }: StockSummaryCardProps) => {
//   return (
//     <div className="bg-white/5 border border-white/10 p-6 rounded-2xl flex justify-between items-center">
//       <div>
//         <div className="flex items-center gap-3">
//           <h2 className="text-4xl font-bold font-mono">
//             ₹{snapshot.Close.toLocaleString()}
//           </h2>
//           <Badge>{snapshot.Ticker}</Badge>
//         </div>

//         <p className="text-xs text-muted-foreground mt-1">
//           Snapshot: {new Date(snapshot.Date).toLocaleDateString()}
//         </p>
//       </div>

//       <div className="text-right">
//         <p className="text-sm text-muted-foreground">MA 50</p>
//         <p className="font-mono">₹{snapshot.MA_50.toFixed(2)}</p>

//         <p className="text-sm text-muted-foreground mt-2">RSI</p>
//         <p className="font-mono">{snapshot.RSI_14.toFixed(1)}</p>
//       </div>
//     </div>
//   );
// };
import { cn } from "@/lib/utils";
import { MarketSnapshot } from "@/services/stockService";
import { Badge } from "@/components/ui/badge";

export const StockSummaryCard = ({ snapshot }: { snapshot: MarketSnapshot }) => {
  // 🛡️ Safety Guard: prevents crash if snapshot is null during initial load
  if (!snapshot) {
    return (
      <div className="bg-white/5 border border-white/10 p-6 rounded-xl animate-pulse">
        <p className="text-sm text-muted-foreground text-center">Loading snapshot data...</p>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 p-6 rounded-xl flex justify-between items-center transition-all hover:bg-white/10">
      <div>
        <div className="flex items-center gap-2">
          {/* ✅ FIXED: Changed .close to .Close */}
          <h2 className="text-3xl font-bold font-mono">
            ₹{snapshot.Close.toLocaleString(undefined, { minimumFractionDigits: 2 })}
          </h2>
          {/* ✅ FIXED: Changed .ticker to .Ticker */}
          <Badge variant="secondary" className="bg-white/10 font-mono">
            {snapshot.Ticker}
          </Badge>
        </div>
        
        <p className="text-[10px] uppercase tracking-wider opacity-50 mt-2">
          {/* ✅ FIXED: Changed .date to .Date */}
          Last Update: {new Date(snapshot.Date).toLocaleDateString()}
        </p>
      </div>

      <div className="text-right space-y-1">
        <div className="flex flex-col">
          <span className="text-[10px] text-muted-foreground uppercase">MA 50</span>
          {/* ✅ FIXED: Changed .ma_50 to .MA_50 */}
          <span className="font-mono text-sm font-medium">₹{snapshot.MA_50.toFixed(2)}</span>
        </div>
        
        <div className="flex flex-col mt-2">
          <span className="text-[10px] text-muted-foreground uppercase">RSI (14)</span>
          {/* ✅ FIXED: Changed .rsi_14 to .RSI_14 */}
          <span className={cn(
            "font-mono text-sm font-medium",
            snapshot.RSI_14 > 70 ? "text-red-400" : snapshot.RSI_14 < 30 ? "text-green-400" : "text-white"
          )}>
            {snapshot.RSI_14.toFixed(1)}
          </span>
        </div>
      </div>
    </div>
  );
};