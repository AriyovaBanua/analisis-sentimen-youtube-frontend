import axios, { AxiosError } from "axios";
import type { AnalyzeRequest, AnalyzeResponse } from "@/types";

const API_URL_KEY = import.meta.env.VITE_API_URL_KEY ;
const DEFAULT_API_URL = import.meta.env.VITE_DEFAULT_API_URL ;

export function getApiUrl(): string {
  return localStorage.getItem(API_URL_KEY) || DEFAULT_API_URL;
}

export function setApiUrl(url: string): void {
  localStorage.setItem(API_URL_KEY, url);
}

export async function analyzeYoutubeUrl(
  request: AnalyzeRequest
): Promise<AnalyzeResponse> {
  const baseUrl = getApiUrl();
  try {
    const response = await axios.post<AnalyzeResponse>(
      `${baseUrl}/analyze`,
      request,
      { timeout: 120000 }
    );
    return response.data;
  } catch (error) {
    if (error instanceof AxiosError) {
      if (error.response?.status === 429) {
        const retryAfter = error.response.headers["retry-after"];
        throw new ApiError(
          "Rate limit exceeded. Please wait before trying again.",
          429,
          retryAfter ? parseInt(retryAfter) : 60
        );
      }
      if (error.response?.status === 400) {
        throw new ApiError(
          error.response.data?.detail || "Invalid YouTube URL. Please check the format.",
          400
        );
      }
      if (error.response?.status === 404) {
        throw new ApiError("Video not found. Please check the URL.", 404);
      }
      throw new ApiError(
        error.response?.data?.detail || "Server error. Please try again later.",
        error.response?.status || 500
      );
    }
    if (error instanceof AxiosError && !error.response) {
      throw new ApiError(
        "Cannot connect to the API server. Check your API URL in Settings.",
        0
      );
    }
    throw error;
  }
}

export class ApiError extends Error {
  status: number;
  retryAfter?: number;

  constructor(message: string, status: number, retryAfter?: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.retryAfter = retryAfter;
  }
}
