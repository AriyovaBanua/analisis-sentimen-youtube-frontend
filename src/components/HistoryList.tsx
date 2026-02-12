import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { AnalysisHistoryItem } from "@/types";
import { Clock, Trash2, ExternalLink } from "lucide-react";

interface HistoryListProps {
  history: AnalysisHistoryItem[];
  onSelect: (item: AnalysisHistoryItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
  limit?: number;
}

export function HistoryList({
  history,
  onSelect,
  onDelete,
  onClearAll,
  limit,
}: HistoryListProps) {
  const items = limit ? history.slice(0, limit) : history;

  if (items.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        <Clock className="mx-auto h-8 w-8 mb-2 opacity-50" />
        <p className="text-sm">No analysis history yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Recent Analyses
        </h3>
        {!limit && history.length > 0 && (
          <Button variant="ghost" size="sm" onClick={onClearAll} className="text-destructive hover:text-destructive">
            Clear All
          </Button>
        )}
      </div>

      {items.map((item) => (
        <Card
          key={item.id}
          className="cursor-pointer hover:border-primary/40 transition-colors"
          onClick={() => onSelect(item)}
        >
          <CardContent className="p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <p className="text-xs text-muted-foreground">
                  {new Date(item.date).toLocaleString()}
                </p>
                <p className="text-sm font-medium truncate mt-0.5">
                  Video: {item.videoId}
                </p>
                <div className="flex gap-2 mt-1 text-xs">
                  <span className="text-sentiment-positive">+{item.stats.positif}</span>
                  <span className="text-sentiment-negative">-{item.stats.negatif}</span>
                  <span className="text-sentiment-neutral">~{item.stats.netral}</span>
                  <span className="text-muted-foreground">({item.totalComments} total)</span>
                </div>
              </div>
              <div className="flex gap-1 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item);
                  }}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(item.id);
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
