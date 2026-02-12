import { Card, CardContent } from "@/components/ui/card";
import type { SentimentStats } from "@/types";
import { MessageSquare, ThumbsUp, ThumbsDown, Minus, Target } from "lucide-react";

interface SummaryStatsProps {
  stats: SentimentStats;
}

export function SummaryStats({ stats }: SummaryStatsProps) {
  const items = [
    {
      label: "Total Comments",
      value: stats.total,
      icon: MessageSquare,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "Positif",
      value: `${stats.positif} (${stats.positifPct.toFixed(1)}%)`,
      icon: ThumbsUp,
      color: "text-sentiment-positive",
      bg: "bg-sentiment-positive/10",
    },
    {
      label: "Negatif",
      value: `${stats.negatif} (${stats.negatifPct.toFixed(1)}%)`,
      icon: ThumbsDown,
      color: "text-sentiment-negative",
      bg: "bg-sentiment-negative/10",
    },
    {
      label: "Netral",
      value: `${stats.netral} (${stats.netralPct.toFixed(1)}%)`,
      icon: Minus,
      color: "text-sentiment-neutral",
      bg: "bg-sentiment-neutral/10",
    },
    {
      label: "Avg Confidence",
      value: `${(stats.avgConfidence * 100).toFixed(1)}%`,
      icon: Target,
      color: "text-primary",
      bg: "bg-primary/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <Card key={item.label} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className={`rounded-md p-1.5 ${item.bg}`}>
                <item.icon className={`h-4 w-4 ${item.color}`} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{item.label}</p>
            <p className="text-lg font-bold tracking-tight">{item.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
