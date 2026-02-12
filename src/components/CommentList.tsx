import { useMemo, useState, useEffect } from "react";
import { Virtuoso } from "react-virtuoso";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CommentFilter } from "@/components/CommentFilter";
import type { Prediction, SentimentFilter, SentimentStats } from "@/types";

interface CommentListProps {
  predictions: Prediction[];
  stats: SentimentStats;
}

const sentimentStyles: Record<string, string> = {
  positif: "bg-sentiment-positive text-sentiment-positive-foreground",
  negatif: "bg-sentiment-negative text-sentiment-negative-foreground",
  netral: "bg-sentiment-neutral text-sentiment-neutral-foreground",
};

export function CommentList({ predictions, stats }: CommentListProps) {
  const [filter, setFilter] = useState<SentimentFilter>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 300);
    return () => clearTimeout(timer);
  }, [search]);

  const filtered = useMemo(() => {
    let items = predictions;
    if (filter !== "all") {
      items = items.filter((p) => p.label === filter);
    }
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      items = items.filter((p) => p.text.toLowerCase().includes(q));
    }
    return items;
  }, [predictions, filter, debouncedSearch]);

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Comments ({filtered.length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <CommentFilter
          filter={filter}
          onFilterChange={setFilter}
          search={search}
          onSearchChange={setSearch}
          stats={stats}
        />

        <div className="h-[400px] lg:h-[500px]">
          <Virtuoso
            totalCount={filtered.length}
            itemContent={(index) => {
              const item = filtered[index];
              return (
                <div className="py-2 px-1 border-b border-border last:border-0">
                  <div className="flex items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm leading-relaxed break-words">{item.text}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <Badge className={sentimentStyles[item.label]}>
                        {item.label}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {(item.score * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
