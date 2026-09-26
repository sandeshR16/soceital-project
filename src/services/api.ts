import type { DashboardData, DetectionResult, EnvironmentalData, Recommendation, ScanHistoryItem, UserProfile } from "@/types/agri";
import * as demo from "@/services/mockApi";

const baseUrl = import.meta.env["VITE_API_BASE_URL"]?.replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  if (!baseUrl) throw new Error("API base URL is not configured");
  const response = await fetch(`${baseUrl}${path}`, init);
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.json() as Promise<T>;
}

export const agriApi = {
  analyzeCropImage: async (file: File): Promise<DetectionResult> => {
    if (!baseUrl) return (await demo.analyzeCropImage(file)).data;
    const body = new FormData(); body.append("image", file);
    const result = await request<DetectionResult>("/api/analyze", { method: "POST", body });
    return { ...result, id: result.id || `scan-${Date.now()}`, createdAt: result.createdAt || new Date().toISOString() };
  },
  getDashboardData: async (): Promise<DashboardData> => baseUrl ? request("/api/dashboard") : (await demo.getDashboardData()).data,
  getScanHistory: async (): Promise<ScanHistoryItem[]> => baseUrl ? request("/api/history") : (await demo.getScanHistory()).data,
  getScanById: async (id: string): Promise<DetectionResult | undefined> => baseUrl ? request(`/api/history/${encodeURIComponent(id)}`) : (await demo.getScanById(id)).data,
  getEnvironmentalData: async (): Promise<EnvironmentalData> => baseUrl ? request("/api/environment") : (await demo.getEnvironmentalData()).data,
  getRecommendations: async (): Promise<Recommendation[]> => baseUrl ? request("/api/recommendations") : (await demo.getRecommendations()).data,
  saveScan: async (scan: DetectionResult): Promise<DetectionResult> => baseUrl ? request("/api/scan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(scan) }) : (await demo.saveScan(scan)).data,
  getProfile: demo.getProfile,
  saveProfile: demo.saveProfile,
};