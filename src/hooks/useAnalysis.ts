import { useState, useCallback } from "react";
import { analyzeYoutubeUrl, ApiError } from "@/services/api";
import type { AnalyzeResponse, SentimentStats, AnalysisHistoryItem } from "@/types";

export function computeStats(data: AnalyzeResponse): SentimentStats {
  const total = data.predictions.length;
  const positif = data.predictions.filter((p) => p.label === "positif").length;
  const negatif = data.predictions.filter((p) => p.label === "negatif").length;
  const netral = data.predictions.filter((p) => p.label === "netral").length;
  const avgConfidence =
    total > 0
      ? data.predictions.reduce((sum, p) => sum + p.score, 0) / total
      : 0;

  return {
    total,
    positif,
    negatif,
    netral,
    positifPct: total > 0 ? (positif / total) * 100 : 0,
    negatifPct: total > 0 ? (negatif / total) * 100 : 0,
    netralPct: total > 0 ? (netral / total) * 100 : 0,
    avgConfidence,
  };
}

export function useAnalysis() {
  const [data, setData] = useState<AnalyzeResponse | null>(null);
  const [stats, setStats] = useState<SentimentStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryAfter, setRetryAfter] = useState<number | null>(null);

  const analyze = useCallback(async (youtube_url: string, maxResults: number) => {
    setLoading(true);
    setError(null);
    setRetryAfter(null);
    try {
      const result = await analyzeYoutubeUrl({ youtube_url, max_results: maxResults });
      setData(result);
      setStats(computeStats(result));
      return result;
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        if (err.retryAfter) setRetryAfter(err.retryAfter);
      } else {
        setError("An unexpected error occurred.");
      }
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFromHistory = useCallback((item: AnalysisHistoryItem) => {
    const response: AnalyzeResponse = {
      video_id: item.videoId,
      total_comments: item.totalComments,
      predictions: item.predictions,
    };
    setData(response);
    setStats(item.stats);
    setError(null);
    setRetryAfter(null);
  }, []);

  return { data, stats, loading, error, retryAfter, analyze, loadFromHistory };
}
