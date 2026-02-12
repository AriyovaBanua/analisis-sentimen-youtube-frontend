import { useState, useCallback } from "react";
import { getApiUrl, setApiUrl as saveApiUrl } from "@/services/api";

export function useSettings() {
  const [apiUrl, setApiUrlState] = useState(getApiUrl);

  const updateApiUrl = useCallback((url: string) => {
    saveApiUrl(url);
    setApiUrlState(url);
  }, []);

  return { apiUrl, updateApiUrl };
}
