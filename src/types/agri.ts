export type DetectionType = "disease" | "pest" | "healthy";
export type Severity = "low" | "moderate" | "high";

export interface DetectionResult {
  id: string;
  crop: string;
  condition: string;
  type: DetectionType;
  confidence: number;
  severity: Severity;
  severity_score: number;
  symptoms: string[];
  recommendations: string[];
  imageUrl?: string;
  createdAt: string;
}

export type CropScan = DetectionResult;
export type ScanHistoryItem = DetectionResult;

export interface Recommendation {
  id: string;
  category: "Disease Management" | "Pest Management" | "Prevention" | "Crop Care" | "Environmental Monitoring";
  condition: string;
  crops: string[];
  symptoms: string[];
  management: string[];
  prevention: string[];
  monitoring: string[];
}

export interface EnvironmentalData {
  temperature: number;
  humidity: number;
  soilMoisture: number;
  risk: Severity;
  labels: string[];
  temperatureTrend: number[];
  humidityTrend: number[];
  soilMoistureTrend: number[];
}

export interface DashboardStats {
  totalScans: number;
  healthy: number;
  disease: number;
  pest: number;
  healthDistribution: { name: string; value: number }[];
  severityDistribution: { name: string; value: number }[];
}

export interface UserProfile {
  name: string;
  farmName: string;
  location: string;
  primaryCrop: string;
  farmSize: string;
  notifications: boolean;
  environmentalAlerts: boolean;
  language: string;
}

export interface ApiResponse<T> {
  data: T;
  demo: boolean;
}

export interface DashboardData {
  stats: DashboardStats;
  recentScans: ScanHistoryItem[];
}