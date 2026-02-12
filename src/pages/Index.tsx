import { useNavigate } from "react-router-dom";
import { URLForm } from "@/components/URLForm";
import { HistoryList } from "@/components/HistoryList";
import { useAnalysis, computeStats } from "@/hooks/useAnalysis";
import { useHistory } from "@/hooks/useHistory";
import { BarChart3 } from "lucide-react";
import type { AnalysisHistoryItem } from "@/types";

const Index = () => {
  const navigate = useNavigate();
  const { analyze, loading, error, loadFromHistory } = useAnalysis();
  const { history, addToHistory, deleteItem } = useHistory();

  const handleSubmit = async (url: string, maxResults: number) => {
    const result = await analyze(url, maxResults);
    if (result) {
      const stats = computeStats(result);
      const historyItem: AnalysisHistoryItem = {
        id: `${result.video_id}-${Date.now()}`,
        date: new Date().toISOString(),
        videoId: result.video_id,
        url,
        totalComments: result.total_comments,
        stats,
        predictions: result.predictions,
      };
      addToHistory(historyItem);
      // Store current analysis in sessionStorage for dashboard
      sessionStorage.setItem("currentAnalysis", JSON.stringify(historyItem));
      navigate("/dashboard");
    }
  };

  const handleHistorySelect = (item: AnalysisHistoryItem) => {
    sessionStorage.setItem("currentAnalysis", JSON.stringify(item));
    navigate("/dashboard");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Hero */}
      <section className="text-center space-y-3 pt-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
          <BarChart3 className="h-4 w-4" />
          Indonesian YouTube Comment Analyzer
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          Analisis Sentimen Komentar YouTube Bahasa Indonesia
        </h1>
        <p className="text-muted-foreground text-lg max-w-md mx-auto">
          Tempelkan URL YouTube dan dapatkan analisis sentimen komentar secara instan dengan grafik interaktif.
        </p>
      </section>

      {/* Form */}
      <URLForm onSubmit={handleSubmit} loading={loading} />

      {/* Error */}
      {error && (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Recent history */}
      <HistoryList
        history={history}
        onSelect={handleHistorySelect}
        onDelete={deleteItem}
        onClearAll={() => {}}
        limit={5}
      />
    </div>
  );
};

export default Index;
