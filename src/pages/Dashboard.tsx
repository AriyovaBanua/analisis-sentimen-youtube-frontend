import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SummaryStats } from "@/components/SummaryStats";
import { SentimentPieChart } from "@/components/SentimentPieChart";
import { SentimentBarChart } from "@/components/SentimentBarChart";
import { CommentList } from "@/components/CommentList";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import type { AnalysisHistoryItem } from "@/types";

const Dashboard = () => {
  const navigate = useNavigate();
  const [analysis, setAnalysis] = useState<AnalysisHistoryItem | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("currentAnalysis");
    if (raw) {
      setAnalysis(JSON.parse(raw));
    } else {
      navigate("/");
    }
  }, [navigate]);

  if (!analysis) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-xl font-bold">Analysis Results</h1>
          <p className="text-sm text-muted-foreground">
            Video: {analysis.videoId} · {analysis.totalComments} comments
          </p>
        </div>
      </div>

      <SummaryStats stats={analysis.stats} />

      <div className="grid gap-6 md:grid-cols-2">
        <SentimentPieChart stats={analysis.stats} />
        <SentimentBarChart stats={analysis.stats} />
      </div>

      <CommentList predictions={analysis.predictions} stats={analysis.stats} />
    </div>
  );
};

export default Dashboard;
