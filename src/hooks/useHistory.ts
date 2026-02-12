import { useState, useCallback } from "react";
import type { AnalysisHistoryItem } from "@/types";

const HISTORY_KEY = "sentiment_analysis_history";

function loadHistory(): AnalysisHistoryItem[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHistory(items: AnalysisHistoryItem[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
}

export function useHistory() {
  const [history, setHistory] = useState<AnalysisHistoryItem[]>(loadHistory);

  const addToHistory = useCallback((item: AnalysisHistoryItem) => {
    setHistory((prev) => {
      const next = [item, ...prev.filter((h) => h.id !== item.id)];
      saveHistory(next);
      return next;
    });
  }, []);

  const deleteItem = useCallback((id: string) => {
    setHistory((prev) => {
      const next = prev.filter((h) => h.id !== id);
      saveHistory(next);
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  }, []);

  return { history, addToHistory, deleteItem, clearAll };
}
