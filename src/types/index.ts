export interface AnalyzeRequest {
  youtube_url: string;
  max_results: number;
}

export interface Prediction {
  text: string;
  label: string;
  score: number;
}

export interface AnalyzeResponse {
  video_id: string;
  total_comments: number;
  predictions: Prediction[];
}

export interface SentimentStats {
  total: number;
  positif: number;
  negatif: number;
  netral: number;
  positifPct: number;
  negatifPct: number;
  netralPct: number;
  avgConfidence: number;
}

export interface AnalysisHistoryItem {
  id: string;
  date: string;
  videoId: string;
  url: string;
  totalComments: number;
  stats: SentimentStats;
  predictions: Prediction[];
}

export type SentimentFilter = "all" | "positif" | "negatif" | "netral";
