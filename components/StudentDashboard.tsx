import React, { useState } from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { LogOut, Brain, Activity, Sparkles, Loader2 } from 'lucide-react';
import StudentChat from './StudentChat';
import { AppConfig, Message, AnalysisResult, User } from '../types';
import { analyzePerformance } from '../services/geminiService';

interface StudentDashboardProps {
  currentUser: User;
  config: AppConfig;
  chatHistory: Message[];
  setChatHistory: React.Dispatch<React.SetStateAction<Message[]>>;
  analysisResult: AnalysisResult | null;
  setAnalysisResult: (result: AnalysisResult | null) => void;
  onLogout: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ 
  currentUser,
  config, 
  chatHistory, 
  setChatHistory, 
  analysisResult, 
  setAnalysisResult, 
  onLogout 
}) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (chatHistory.length < 2) return;
    setIsAnalyzing(true);
    try {
      // Pass the API Key from config to the analysis service
      const result = await analyzePerformance(config.apiKey, chatHistory);
      setAnalysisResult(result);
    } catch (error) {
      console.error(error);
      alert("Không thể phân tích: " + error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Convert analysis result to chart data format
  const chartData = analysisResult ? [
    { subject: 'Logic', A: analysisResult.metrics.logic, fullMark: 100 },
    { subject: 'Phản biện', A: analysisResult.metrics.criticalThinking, fullMark: 100 },
    { subject: 'Sáng tạo', A: analysisResult.metrics.creativity, fullMark: 100 },
    { subject: 'Giao tiếp', A: analysisResult.metrics.communication, fullMark: 100 },
    { subject: 'Vận dụng', A: analysisResult.metrics.knowledgeApplication, fullMark: 100 },
  ] : [];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-cyan-500" />
            <span className="font-bold text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              Digital Mind Shield
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-400 hidden sm:block">
              Xin chào, <span className="text-white font-medium">{currentUser.name}</span>
            </div>
            <button 
              onClick={onLogout}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors text-slate-400 hover:text-white"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Real Stats - 4 cols */}
        <div className="lg:col-span-4 space-y-6 flex flex-col">
          <div className="glass-panel p-5 rounded-2xl flex-1 flex flex-col">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-white">
              <Activity className="w-5 h-5 text-purple-400" />
              Đánh giá Năng lực Thực tế
            </h3>
            
            <div className="flex-1 min-h-[300px] w-full relative">
              {analysisResult ? (
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Radar
                      name={currentUser.name}
                      dataKey="A"
                      stroke="#8b5cf6"
                      strokeWidth={3}
                      fill="#8b5cf6"
                      fillOpacity={0.5}
                    />
                    <Tooltip 
                       contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', color: '#f8fafc' }}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 text-center p-4 border border-dashed border-white/10 rounded-xl">
                  <Brain className="w-12 h-12 mb-3 opacity-50" />
                  <p className="text-sm">Chưa có dữ liệu phân tích.</p>
                  <p className="text-xs mt-1 text-slate-600">Hãy trò chuyện với Bot và nhấn nút "Chấm điểm" bên dưới.</p>
                </div>
              )}
            </div>

            {/* Analysis Feedback Area */}
            {analysisResult && (
              <div className="mt-4 p-4 bg-purple-500/10 border border-purple-500/20 rounded-xl">
                 <h4 className="text-sm font-semibold text-purple-300 mb-1">Nhận xét của AI:</h4>
                 <p className="text-xs text-slate-300 leading-relaxed italic">
                   "{analysisResult.feedback}"
                 </p>
              </div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || chatHistory.length < 2}
              className="mt-6 w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-medium shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Đang chấm điểm...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Chấm điểm & Phân tích Phiên học
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Chat Interface - 8 cols */}
        <div className="lg:col-span-8 h-[600px] lg:h-auto">
          <StudentChat 
            config={config} 
            chatHistory={chatHistory} 
            setChatHistory={setChatHistory} 
          />
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;