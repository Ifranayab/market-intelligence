export interface Database {
  public: {
    Tables: {
      market_intelligence: {
        Row: {
          Ticker: string
          ML_Confidence: number | null
          Market_Regime: string | null
          // This tells the code your table has these columns
        }
      }
    }
  }
}