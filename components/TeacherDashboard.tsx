import React, { useState } from 'react';
import { 
  Settings, Users, Save, BrainCircuit, LogOut, 
  MessageSquare, Search, ChevronRight, X, TrendingUp, Key 
} from 'lucide-react';
import { AppConfig, User, StudentRecord } from '../types';

interface TeacherDashboardProps {
  currentUser: User;
  users: User[];
  studentRecords: Record<string, StudentRecord>;
  config: AppConfig;
  onUpdateConfig: (newConfig: AppConfig) => void;
  onLogout: () => void;
}

const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ 
  currentUser,
  users,
  studentRecords,
  config, 
  onUpdateConfig, 
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'config' | 'students'>('students');
  const [tempInstruction, setTempInstruction] = useState(config.systemInstruction);
  const [tempApiKey, setTempApiKey] = useState(config.apiKey);
  const [isSaved, setIsSaved] = useState(false);
  
  // Student Detail State
  const [selectedStudentUsername, setSelectedStudentUsername] = useState<string | null>(null);

  const handleSave = () => {
    onUpdateConfig({
      systemInstruction: tempInstruction,
      apiKey: tempApiKey
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const students = users.filter(u => u.role === 'student');
  const selectedStudent = selectedStudentUsername ? users.find(u => u.username === selectedStudentUsername) : null;
  const selectedRecord = selectedStudentUsername ? studentRecords[selectedStudentUsername] : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-white/10 bg-slate-900/50 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BrainCircuit className="w-6 h-6 text-purple-500" />
            <span className="font-bold text-lg tracking-tight">Teacher Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
             <span className="text-sm text-slate-400">Giáo viên: <b className="text-white">{currentUser.name}</b></span>
             <button 
              onClick={onLogout}
              className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Đăng xuất
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Tabs */}
        <div className="flex gap-4 mb-8">
           <button
            onClick={() => { setActiveTab('students'); setSelectedStudentUsername(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === 'students' 
                ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-500/25' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            Quản Lý Học Sinh
          </button>
          <button
            onClick={() => setActiveTab('config')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              activeTab === 'config' 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/25' 
                : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            <Settings className="w-4 h-4" />
            Cấu hình Hệ thống
          </button>
        </div>

        {activeTab === 'config' ? (
          <div className="glass-panel p-6 rounded-xl animate-fade-in">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Settings className="w-5 h-5 text-purple-400" />
              Thiết lập AI Core
            </h2>
            <div className="space-y-6">
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <Key className="w-4 h-4 text-yellow-500" />
                  Google Gemini API Key
                </label>
                <div className="relative">
                  <input
                    type="password"
                    value={tempApiKey}
                    onChange={(e) => setTempApiKey(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none"
                    placeholder="Nhập API Key của bạn (nếu có)..."
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    * Nếu để trống, hệ thống sẽ sử dụng API Key mặc định của môi trường (nếu có).
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2 flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-cyan-500" />
                  System Instruction (Luật cho Bot)
                </label>
                <textarea
                  value={tempInstruction}
                  onChange={(e) => setTempInstruction(e.target.value)}
                  rows={8}
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-slate-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all outline-none leading-relaxed"
                  placeholder="Nhập hướng dẫn hệ thống cho AI..."
                />
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-lg shadow-purple-500/20 active:scale-95"
                >
                  <Save className="w-4 h-4" />
                  {isSaved ? 'Đã Lưu Cấu Hình!' : 'Lưu Cấu Hình'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            {!selectedStudentUsername ? (
              /* STUDENT LIST VIEW */
              <div className="glass-panel overflow-hidden rounded-xl">
                 <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <h2 className="text-xl font-semibold flex items-center gap-2 text-white">
                      <Users className="w-5 h-5 text-cyan-400" />
                      Danh Sách Học Sinh ({students.length})
                    </h2>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                      <input 
                        type="text" 
                        placeholder="Tìm học sinh..." 
                        className="bg-black/30 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-cyan-500 w-64"
                      />
                    </div>
                 </div>
                 
                 <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/5 text-slate-400 uppercase font-medium">
                        <tr>
                          <th className="px-6 py-4">Họ và tên</th>
                          <th className="px-6 py-4">Username</th>
                          <th className="px-6 py-4">Trạng thái</th>
                          <th className="px-6 py-4">Điểm trung bình</th>
                          <th className="px-6 py-4 text-right">Hành động</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {students.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                              Chưa có học sinh nào đăng ký.
                            </td>
                          </tr>
                        ) : (
                          students.map(std => {
                            const record = studentRecords[std.username];
                            const hasAnalysis = record?.analysisResult;
                            const avgScore = hasAnalysis 
                              ? Math.round(Object.values(record.analysisResult!.metrics).reduce((a: number, b: number) => a + b, 0) / 5)
                              : '-';

                            return (
                              <tr key={std.username} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4 font-medium text-white">{std.name}</td>
                                <td className="px-6 py-4 text-slate-400">@{std.username}</td>
                                <td className="px-6 py-4">
                                  {record && (Date.now() - record.lastActive < 5 * 60 * 1000) ? (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                      Online
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-700/30 text-slate-400 border border-slate-700">
                                      Offline
                                    </span>
                                  )}
                                </td>
                                <td className="px-6 py-4">
                                  {avgScore !== '-' ? (
                                    <span className={`font-bold ${avgScore > 80 ? 'text-green-400' : avgScore > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                                      {avgScore}/100
                                    </span>
                                  ) : (
                                    <span className="text-slate-600">--</span>
                                  )}
                                </td>
                                <td className="px-6 py-4 text-right">
                                  <button 
                                    onClick={() => setSelectedStudentUsername(std.username)}
                                    className="text-cyan-400 hover:text-white flex items-center gap-1 ml-auto font-medium transition-colors"
                                  >
                                    Chi tiết <ChevronRight className="w-4 h-4" />
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                 </div>
              </div>
            ) : (
              /* DETAIL VIEW */
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in-up">
                 {/* Detail Sidebar */}
                 <div className="lg:col-span-1 space-y-6">
                    <button 
                      onClick={() => setSelectedStudentUsername(null)}
                      className="flex items-center gap-2 text-slate-400 hover:text-white mb-2 transition-colors"
                    >
                      <ChevronRight className="w-4 h-4 rotate-180" /> Quay lại danh sách
                    </button>

                    <div className="glass-panel p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-6">
                         <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                            {selectedStudent?.name.charAt(0)}
                         </div>
                         <div>
                            <h2 className="text-xl font-bold text-white">{selectedStudent?.name}</h2>
                            <p className="text-sm text-slate-400">@{selectedStudent?.username}</p>
                         </div>
                      </div>

                      <div className="space-y-4">
                          <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                            <h4 className="text-xs text-slate-500 uppercase mb-2">Số tin nhắn</h4>
                            <div className="text-2xl font-mono text-white">
                              {selectedRecord?.chatHistory.length || 0}
                            </div>
                          </div>
                          <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                            <h4 className="text-xs text-slate-500 uppercase mb-2">Lần cuối hoạt động</h4>
                            <div className="text-sm text-slate-300">
                              {selectedRecord ? new Date(selectedRecord.lastActive).toLocaleString() : 'Chưa hoạt động'}
                            </div>
                          </div>
                      </div>
                    </div>

                    {selectedRecord?.analysisResult && (
                      <div className="glass-panel p-6 rounded-xl">
                         <h3 className="font-semibold text-purple-400 mb-4 flex items-center gap-2">
                           <TrendingUp className="w-4 h-4" /> Điểm Số Chi Tiết
                         </h3>
                         <div className="space-y-3">
                            {Object.entries(selectedRecord.analysisResult.metrics).map(([key, value]) => (
                              <div key={key} className="space-y-1">
                                <div className="flex justify-between text-xs text-slate-400 uppercase">
                                  <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                  <span className="text-white">{value}/100</span>
                                </div>
                                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-purple-500 to-cyan-500"
                                    style={{ width: `${value}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                         </div>
                      </div>
                    )}
                 </div>

                 {/* Detail Content (Chat Log & Feedback) */}
                 <div className="lg:col-span-2 space-y-6">
                    {/* Feedback Card */}
                    {selectedRecord?.analysisResult && (
                      <div className="glass-panel p-6 rounded-xl border-l-4 border-green-500">
                        <h3 className="text-lg font-semibold text-green-400 mb-2">Nhận xét từ AI</h3>
                        <p className="text-slate-300 italic leading-relaxed">"{selectedRecord.analysisResult.feedback}"</p>
                      </div>
                    )}

                    {/* Chat Logs */}
                    <div className="glass-panel rounded-xl flex flex-col h-[600px]">
                      <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
                        <h3 className="font-semibold text-white flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-cyan-400" />
                          Lịch sử Trò chuyện
                        </h3>
                      </div>
                      
                      <div className="flex-1 overflow-y-auto p-4 space-y-4">
                         {!selectedRecord || selectedRecord.chatHistory.length === 0 ? (
                           <div className="h-full flex flex-col items-center justify-center text-slate-500">
                             <MessageSquare className="w-12 h-12 mb-3 opacity-20" />
                             <p>Chưa có dữ liệu trò chuyện.</p>
                           </div>
                         ) : (
                           selectedRecord.chatHistory.map(msg => (
                             <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs font-bold ${
                                  msg.role === 'user' ? 'bg-purple-900 text-purple-200' : 'bg-cyan-900 text-cyan-200'
                                }`}>
                                  {msg.role === 'user' ? 'HS' : 'AI'}
                                </div>
                                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm whitespace-pre-wrap ${
                                  msg.role === 'user' 
                                    ? 'bg-purple-600/20 text-purple-100 border border-purple-500/30' 
                                    : 'bg-slate-800 text-slate-300 border border-white/10'
                                }`}>
                                  {msg.text}
                                  <div className="text-[10px] opacity-50 mt-1 text-right">
                                    {new Date(msg.timestamp).toLocaleTimeString()}
                                  </div>
                                </div>
                             </div>
                           ))
                         )}
                      </div>
                    </div>
                 </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default TeacherDashboard;