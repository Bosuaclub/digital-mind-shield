export type Role = 'teacher' | 'student';

export interface User {
  username: string;
  password?: string; // Trong thực tế nên hash, ở đây lưu plain text cho demo
  name: string;
  role: Role;
}

export interface Message {
  id: string;
  role: 'user' | 'model' | 'system';
  text: string;
  timestamp: number;
}

export interface AppConfig {
  systemInstruction: string;
  apiKey: string;
}

export interface AnalysisMetrics {
  logic: number;
  criticalThinking: number;
  creativity: number;
  communication: number;
  knowledgeApplication: number;
}

export interface AnalysisResult {
  metrics: AnalysisMetrics;
  feedback: string;
  timestamp: number;
}

// Cấu trúc lưu trữ dữ liệu của một học sinh cụ thể
export interface StudentRecord {
  chatHistory: Message[];
  analysisResult: AnalysisResult | null;
  lastActive: number;
}

export interface ChartDataPoint {
  subject: string;
  score: number;
  fullMark: number;
}