import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SentimentStats } from "@/types";

interface SentimentBarChartProps {
  stats: SentimentStats;
}

const COLORS = {
  Positif: "hsl(160, 84%, 39%)",
  Negatif: "hsl(0, 84%, 60%)",
  Netral: "hsl(215, 16%, 47%)",
};

export function SentimentBarChart({ stats }: SentimentBarChartProps) {
  const data = [
    { name: "Positif", count: stats.positif },
    { name: "Negatif", count: stats.negatif },
    { name: "Netral", count: stats.netral },
  ];

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Jumlah Komentar</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={data}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                borderRadius: "8px",
                border: "1px solid hsl(var(--border))",
                background: "hsl(var(--popover))",
                color: "hsl(var(--popover-foreground))",
              }}
            />
            <Bar dataKey="count" radius={[6, 6, 0, 0]}>
              {data.map((entry) => (
                <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
