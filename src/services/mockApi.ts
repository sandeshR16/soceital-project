import type {
  ApiResponse,
  DashboardData,
  DetectionResult,
  EnvironmentalData,
  Recommendation,
  ScanHistoryItem,
  UserProfile,
} from "@/types/agri";

const storageKey = "agrivision.demo.scans";
const profileKey = "agrivision.demo.profile";
const tomatoImage = "/src/assets/tomato-leaf-analysis.jpg";

const sampleScans: ScanHistoryItem[] = [
  { id: "demo-1", crop: "Tomato", condition: "Early Blight", type: "disease", confidence: 0.94, severity: "moderate", severity_score: 56, symptoms: ["Brown leaf spots", "Yellowing", "Irregular lesions"], recommendations: ["Inspect nearby plants", "Monitor affected areas", "Maintain field hygiene"], imageUrl: tomatoImage, createdAt: "2026-09-26T09:30:00.000Z" },
  { id: "demo-2", crop: "Potato", condition: "Healthy", type: "healthy", confidence: 0.97, severity: "low", severity_score: 8, symptoms: ["No clear visible symptoms"], recommendations: ["Continue regular field monitoring", "Maintain appropriate crop care"], createdAt: "2026-09-25T14:10:00.000Z" },
  { id: "demo-3", crop: "Chilli", condition: "Aphid Damage", type: "pest", confidence: 0.91, severity: "high", severity_score: 78, symptoms: ["Leaf curling", "Small insects on leaf underside"], recommendations: ["Inspect nearby plants", "Monitor affected areas", "Consult an agricultural expert"], createdAt: "2026-09-24T11:45:00.000Z" },
  { id: "demo-4", crop: "Rice", condition: "Leaf Blast", type: "disease", confidence: 0.89, severity: "low", severity_score: 28, symptoms: ["Small diamond-shaped lesions", "Leaf discoloration"], recommendations: ["Monitor affected areas", "Maintain field hygiene"], createdAt: "2026-09-23T08:20:00.000Z" },
];

export const demoProfile: UserProfile = {
  name: "Alex Morgan", farmName: "Green Valley Farm", location: "Nashik, Maharashtra", primaryCrop: "Tomato", farmSize: "12 acres", notifications: true, environmentalAlerts: true, language: "English",
};

export const mockRecommendations: Recommendation[] = [
  { id: "r1", category: "Disease Management", condition: "Early Blight", crops: ["Tomato", "Potato"], symptoms: ["Brown concentric spots", "Yellowing leaves", "Lower leaves affected first"], management: ["Inspect nearby plants for similar symptoms", "Remove severely affected plant material where appropriate", "Ask a local agricultural expert about next steps"], prevention: ["Keep tools and growing areas clean", "Avoid prolonged leaf wetness when practical"], monitoring: ["Recheck affected plants over the next several days", "Track changes in a follow-up scan"] },
  { id: "r2", category: "Pest Management", condition: "Aphid Damage", crops: ["Chilli", "Tomato"], symptoms: ["Curled or distorted leaves", "Clusters of small insects", "Sticky residue"], management: ["Inspect the undersides of nearby leaves", "Identify the affected area before taking action", "Consult a qualified agricultural expert for control options"], prevention: ["Monitor new growth regularly", "Encourage a balanced growing environment"], monitoring: ["Revisit affected plants and compare new growth", "Record where symptoms appear"] },
  { id: "r3", category: "Prevention", condition: "Field hygiene", crops: ["All crops"], symptoms: ["Debris around crop rows", "Affected leaves left in growing areas"], management: ["Keep walking paths and crop rows tidy", "Remove severely affected plant material when appropriate"], prevention: ["Clean tools between areas", "Avoid moving suspect plant material through healthy rows"], monitoring: ["Check field edges and neighboring plants", "Reassess after changes in weather"] },
  { id: "r4", category: "Crop Care", condition: "Regular crop checks", crops: ["All crops"], symptoms: ["Changes to leaf color, shape, or growth"], management: ["Note which plants show changes", "Photograph symptoms in good natural light"], prevention: ["Follow locally appropriate crop-care practices", "Keep a consistent observation routine"], monitoring: ["Compare photos from the same plant over time", "Seek expert input if symptoms spread"] },
  { id: "r5", category: "Environmental Monitoring", condition: "Warm, humid conditions", crops: ["All crops"], symptoms: ["Extended humidity", "Persistently wet soil", "Changing temperatures"], management: ["Increase visual checks after weather changes", "Use local sensor readings as a guide"], prevention: ["Follow suitable local watering practices", "Maintain airflow where appropriate"], monitoring: ["Track temperature, humidity, and soil moisture", "Confirm sensor data before changing crop practices"] },
];

export const demoEnvironment: EnvironmentalData = {
  temperature: 28, humidity: 72, soilMoisture: 41, risk: "moderate",
  labels: ["06:00", "09:00", "12:00", "15:00", "18:00", "21:00", "00:00"],
  temperatureTrend: [22, 24, 29, 31, 28, 25, 23], humidityTrend: [84, 78, 64, 59, 72, 80, 86], soilMoistureTrend: [48, 46, 43, 39, 41, 42, 43],
};

function readScans(): ScanHistoryItem[] {
  if (typeof window === "undefined") return sampleScans;
  try {
    const saved = window.localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) as ScanHistoryItem[] : sampleScans;
  } catch {
    return sampleScans;
  }
}

function writeScans(scans: ScanHistoryItem[]) {
  if (typeof window !== "undefined") window.localStorage.setItem(storageKey, JSON.stringify(scans));
}

export async function analyzeCropImage(file: File): Promise<ApiResponse<DetectionResult>> {
  await new Promise((resolve) => window.setTimeout(resolve, 1500));
  const crop = /potato/i.test(file.name) ? "Potato" : /chilli|chili/i.test(file.name) ? "Chilli" : /rice/i.test(file.name) ? "Rice" : "Tomato";
  const example = sampleScans[0];
  if (!example) throw new Error("Demo analysis is unavailable");
  const scan: DetectionResult = {
    ...example,
    id: `scan-${Date.now()}`,
    crop,
    imageUrl: URL.createObjectURL(file),
    createdAt: new Date().toISOString(),
  };
  return { data: scan, demo: true };
}

export async function getDashboardData(): Promise<ApiResponse<DashboardData>> {
  const scans = readScans();
  return { demo: true, data: {
    stats: { totalScans: 128, healthy: 76, disease: 34, pest: 18,
      healthDistribution: [{ name: "Healthy", value: 76 }, { name: "Disease", value: 34 }, { name: "Pest", value: 18 }],
      severityDistribution: [{ name: "Low", value: 18 }, { name: "Moderate", value: 10 }, { name: "High", value: 6 }] },
    recentScans: scans.slice(0, 4),
  } };
}

export async function getScanHistory(): Promise<ApiResponse<ScanHistoryItem[]>> { return { data: readScans(), demo: true }; }
export async function getScanById(id: string): Promise<ApiResponse<DetectionResult | undefined>> { return { data: readScans().find((scan) => scan.id === id) ?? sampleScans.find((scan) => scan.id === id), demo: true }; }
export async function saveScan(data: DetectionResult): Promise<ApiResponse<DetectionResult>> {
  const scans = readScans();
  writeScans([data, ...scans.filter((scan) => scan.id !== data.id)].slice(0, 30));
  return { data, demo: true };
}
export async function getEnvironmentalData(): Promise<ApiResponse<EnvironmentalData>> { return { data: demoEnvironment, demo: true }; }
export async function getRecommendations(): Promise<ApiResponse<Recommendation[]>> { return { data: mockRecommendations, demo: true }; }
export async function getProfile(): Promise<UserProfile> {
  if (typeof window === "undefined") return demoProfile;
  try { const profile = window.localStorage.getItem(profileKey); return profile ? JSON.parse(profile) as UserProfile : demoProfile; } catch { return demoProfile; }
}
export async function saveProfile(profile: UserProfile): Promise<UserProfile> {
  if (typeof window !== "undefined") window.localStorage.setItem(profileKey, JSON.stringify(profile));
  return profile;
}