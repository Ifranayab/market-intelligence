import { Database } from './supabase';
import { NewsArticle } from './news';

// 1. We grab the shape of your 2020 database row
export type MarketRow = Database['public']['Tables']['market_intelligence']['Row'];

// 2. We create the "Hybrid" rule
// This says: Take everything from 2020, but ADD these 3 new 2026 things
export interface HybridStockCard extends MarketRow {
  abhiHeadline: string; // The 2026 Title
  abhiTime: string;     // The "Now" timestamp (Fixes 2020 error)
  link: string;         // The 2026 News URL
}