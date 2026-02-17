export interface NewsArticle {
  title: string;
  url: string;
  publishedAt: string; // This is the live date we want
  source: { name: string };
}