import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import type { SentimentFilter, SentimentStats } from "@/types";

interface CommentFilterProps {
  filter: SentimentFilter;
  onFilterChange: (f: SentimentFilter) => void;
  search: string;
  onSearchChange: (s: string) => void;
  stats: SentimentStats;
}

export function CommentFilter({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  stats,
}: CommentFilterProps) {
  const tabs: { value: SentimentFilter; label: string; count: number }[] = [
    { value: "all", label: "All", count: stats.total },
    { value: "positif", label: "Positif", count: stats.positif },
    { value: "negatif", label: "Negatif", count: stats.negatif },
    { value: "netral", label: "Netral", count: stats.netral },
  ];

  return (
    <div className="space-y-3">
      <Tabs value={filter} onValueChange={(v) => onFilterChange(v as SentimentFilter)}>
        <TabsList className="w-full grid grid-cols-4">
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="text-xs sm:text-sm">
              {tab.label} ({tab.count})
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search comments…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>
    </div>
  );
}
