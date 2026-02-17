"use client";

import { useEffect, useState } from "react";
import {
  Star,
  TrendingUp,
  TrendingDown,
  Minus,
  Bell,
  Brain,
  ArrowUpDown,
  Filter,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfidenceRing } from "@/components/dashboard/ConfidenceRing";

type Signal = "buy" | "hold" | "sell";

interface WatchlistStock {
  ticker: string;
  price: number;
  change: number;
  changePercent: number;
  recommendation: Signal;
  confidence: number;
  lastUpdated: string;
  alerts: string[];
}

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState<WatchlistStock[]>([]);
  const [loading, setLoading] = useState(true);

  const signalConfig = {
    buy: {
      label: "BUY",
      className: "signal-buy",
      icon: TrendingUp,
    },
    hold: {
      label: "HOLD",
      className: "signal-hold",
      icon: Minus,
    },
    sell: {
      label: "SELL",
      className: "signal-sell",
      icon: TrendingDown,
    },
  };

  // 🔹 Load watchlist from Supabase
  useEffect(() => {
    async function loadWatchlist() {
      setLoading(true);

      const { data: auth } = await supabase.auth.getUser();
      if (!auth.user) {
        setLoading(false);
        return;
      }

      // 1️⃣ Get user watchlist tickers
      const { data: watchlistRows } = await supabase
        .from("watchlist")
        .select("ticker")
        .eq("user_id", auth.user.id);

      if (!watchlistRows || watchlistRows.length === 0) {
        setWatchlist([]);
        setLoading(false);
        return;
      }

      const tickers = watchlistRows.map((w) => w.ticker);

      // 2️⃣ Get latest stock data
      const { data: stocks } = await supabase
        .from("latest_market_intelligence")
        .select("*")
        .in("Ticker", tickers);

      if (!stocks) {
        setLoading(false);
        return;
      }

      // 3️⃣ Transform data for UI
      const transformed: WatchlistStock[] = stocks.map((s) => {
        const change = s.Close - s.Open;
        const changePercent = (change / s.Open) * 100;

        return {
          ticker: s.Ticker,
          price: s.Close,
          change,
          changePercent,
          recommendation: s.Market_Regime?.toLowerCase().includes("bull")
            ? "buy"
            : s.Market_Regime?.toLowerCase().includes("neutral")
            ? "hold"
            : "sell",
          confidence: Math.round(s.ML_Confidence * 100),
          lastUpdated: "Just now",
          alerts: [],
        };
      });

      setWatchlist(transformed);
      setLoading(false);
    }

    loadWatchlist();
  }, []);

  // 🔹 Remove from watchlist
  const removeFromWatchlist = async (ticker: string) => {
    const { data: auth } = await supabase.auth.getUser();
    if (!auth.user) return;

    await supabase
      .from("watchlist")
      .delete()
      .eq("user_id", auth.user.id)
      .eq("ticker", ticker);

    setWatchlist((prev) =>
      prev.filter((stock) => stock.ticker !== ticker)
    );
  };

  if (loading) {
    return (
      <div className="p-10 text-center text-muted-foreground animate-pulse">
        Loading watchlist…
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Watchlist</h1>
          <p className="text-muted-foreground">
            Track your favorite stocks with real-time AI recommendations
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <ArrowUpDown className="mr-2 h-4 w-4" />
            Sort
          </Button>
        </div>
      </div>

      {/* AI Insight */}
      <div className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 animate-pulse-glow">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-2">
              Agent Portfolio Insight
            </h3>
            <p className="text-sm text-muted-foreground">
              AI insights will adapt automatically based on your watchlist.
            </p>
          </div>
        </div>
      </div>

      {/* Watchlist Table */}
      <div className="glass-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Change</TableHead>
              <TableHead className="text-center">Recommendation</TableHead>
              <TableHead className="text-center">Confidence</TableHead>
              <TableHead className="text-right">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {watchlist.map((stock, index) => {
              const signal = signalConfig[stock.recommendation];
              const SignalIcon = signal.icon;
              const isPositive = stock.change >= 0;

              return (
                <TableRow
                  key={stock.ticker}
                  className="hover:bg-secondary/30 cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => removeFromWatchlist(stock.ticker)}
                    >
                      <Star className="h-4 w-4 fill-warning text-warning" />
                    </Button>
                  </TableCell>

                  <TableCell>
                    <p className="font-medium">{stock.ticker}</p>
                  </TableCell>

                  <TableCell className="text-right font-mono">
                    ₹{stock.price.toFixed(2)}
                  </TableCell>

                  <TableCell className="text-right">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-mono text-sm",
                        isPositive ? "text-positive" : "text-negative"
                      )}
                    >
                      {isPositive ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {isPositive ? "+" : ""}
                      {stock.changePercent.toFixed(2)}%
                    </span>
                  </TableCell>

                  <TableCell className="text-center">
                    <Badge className={cn("gap-1", signal.className)}>
                      <SignalIcon className="h-3 w-3" />
                      {signal.label}
                    </Badge>
                  </TableCell>

                  <TableCell className="text-center">
                    <ConfidenceRing
                      value={stock.confidence}
                      signal={stock.recommendation}
                      size={50}
                      strokeWidth={4}
                    />
                  </TableCell>

                  <TableCell className="text-right text-xs text-muted-foreground">
                    {stock.lastUpdated}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Watchlist;
