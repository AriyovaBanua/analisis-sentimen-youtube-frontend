import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Search } from "lucide-react";

interface URLFormProps {
  onSubmit: (url: string, maxResults: number) => void;
  loading: boolean;
}

const YOUTUBE_REGEX = /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|shorts\/)|youtu\.be\/)/;

export function URLForm({ onSubmit, loading }: URLFormProps) {
  const [url, setUrl] = useState("");
  const [maxResults, setMaxResults] = useState(100);
  const [urlError, setUrlError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setUrlError("Please enter a YouTube URL");
      return;
    }
    if (!YOUTUBE_REGEX.test(url.trim())) {
      setUrlError("Invalid YouTube URL. Example: https://youtube.com/watch?v=...");
      return;
    }
    setUrlError("");
    onSubmit(url.trim(), maxResults);
  };

  return (
    <Card className="border-2 border-primary/20 shadow-lg">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="youtube-url" className="text-base font-semibold">
              YouTube Video URL
            </Label>
            <Input
              id="youtube-url"
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (urlError) setUrlError("");
              }}
              className="h-12 text-base"
              disabled={loading}
            />
            {urlError && (
              <p className="text-sm text-destructive">{urlError}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="max-results" className="text-base font-semibold">
              Max Comments
            </Label>
            <Input
              id="max-results"
              type="number"
              min={1}
              max={1000}
              value={maxResults}
              onChange={(e) =>
                setMaxResults(Math.min(1000, Math.max(1, parseInt(e.target.value) || 1)))
              }
              className="h-12 w-32 text-base"
              disabled={loading}
            />
            <p className="text-sm text-muted-foreground">1–1000 komentar untuk dianalisis</p>
          </div>

          <Button type="submit" size="lg" className="w-full h-12 text-base" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Analyzing…
              </>
            ) : (
              <>
                <Search className="mr-2 h-5 w-5" />
                Mulai Analisa Komentar
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
