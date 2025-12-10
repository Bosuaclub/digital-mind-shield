import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import TeacherDashboard from './components/TeacherDashboard';
import StudentDashboard from './components/StudentDashboard';
import { AppConfig, Role, User, StudentRecord, Message, AnalysisResult } from './types';
import { DEFAULT_SYSTEM_INSTRUCTION } from './constants';

const App: React.FC = () => {
  // --- DATABASE STATE (With LocalStorage Persistence) ---
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('dms_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [studentRecords, setStudentRecords] = useState<Record<string, StudentRecord>>(() => {
    const saved = localStorage.getItem('dms_records');
    return saved ? JSON.parse(saved) : {};
  });
  
  const [config, setConfig] = useState<AppConfig>(() => {
    const saved = localStorage.getItem('dms_config');
    return saved ? JSON.parse(saved) : {
      systemInstruction: DEFAULT_SYSTEM_INSTRUCTION,
      apiKey: ''
    };
  });

  // --- SESSION STATE ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // --- PERSISTENCE EFFECTS ---
  useEffect(() => {
    localStorage.setItem('dms_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('dms_records', JSON.stringify(studentRecords));
  }, [studentRecords]);

  useEffect(() => {
    localStorage.setItem('dms_config', JSON.stringify(config));
  }, [config]);

  // Seed default teacher if database is empty
  useEffect(() => {
    if (users.length === 0) {
      setUsers([
        { username: 'teacher', password: '123', name: 'Thầy Giáo Demo', role: 'teacher' }
      ]);
    }
  }, [users.length]);

  // --- AUTH ACTIONS ---
  const handleLogin = async (username: string, password: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const user = users.find(u => u.username === username && u.password === password);
    if (!user) throw new Error("Tên đăng nhập hoặc mật khẩu không đúng.");
    
    setCurrentUser(user);
    
    // Init record if student logs in first time
    if (user.role === 'student' && !studentRecords[username]) {
      setStudentRecords(prev => ({
        ...prev,
        [username]: { chatHistory: [], analysisResult: null, lastActive: Date.now() }
      }));
    }
  };

  const handleRegister = async (username: string, password: string, name: string, role: Role) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (users.some(u => u.username === username)) {
      throw new Error("Tên đăng nhập đã tồn tại.");
    }

    const newUser: User = { username, password, name, role };
    setUsers(prev => [...prev, newUser]);
    
    if (role === 'student') {
      setStudentRecords(prev => ({
        ...prev,
        [username]: { chatHistory: [], analysisResult: null, lastActive: Date.now() }
      }));
    }
    
    setCurrentUser(newUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // --- DATA UPDATES ---
  const handleUpdateConfig = (newConfig: AppConfig) => {
    setConfig(newConfig);
  };

  // Called by StudentDashboard when they chat
  const handleUpdateStudentHistory = (updateAction: React.SetStateAction<Message[]>) => {
    if (!currentUser || currentUser.role !== 'student') return;
    
    setStudentRecords(prevRecords => {
      // Get current record safely within the updater to ensure freshness
      const currentRecord = prevRecords[currentUser.username] || { 
        chatHistory: [], analysisResult: null, lastActive: Date.now() 
      };
      
      const oldHistory = currentRecord.chatHistory;

      // Execute functional update if needed
      const newHistory = typeof updateAction === 'function' 
        ? (updateAction as (prev: Message[]) => Message[])(oldHistory)
        : updateAction;

      return {
        ...prevRecords,
        [currentUser.username]: {
          ...currentRecord,
          chatHistory: newHistory,
          lastActive: Date.now()
        }
      };
    });
  };

  // Called by StudentDashboard when analysis is done
  const handleUpdateAnalysis = (result: AnalysisResult | null) => {
    if (!currentUser || currentUser.role !== 'student') return;

    setStudentRecords(prev => ({
      ...prev,
      [currentUser.username]: {
        ...prev[currentUser.username],
        analysisResult: result,
        lastActive: Date.now()
      }
    }));
  };

  // --- RENDER ---
  if (!currentUser) {
    return <Login onLogin={handleLogin} onRegister={handleRegister} />;
  }

  if (currentUser.role === 'teacher') {
    return (
      <TeacherDashboard 
        currentUser={currentUser}
        users={users}
        studentRecords={studentRecords}
        config={config} 
        onUpdateConfig={handleUpdateConfig} 
        onLogout={handleLogout} 
      />
    );
  }

  // Current Student Data
  const myRecord = studentRecords[currentUser.username] || { 
    chatHistory: [], 
    analysisResult: null, 
    lastActive: Date.now() 
  };

  return (
    <StudentDashboard 
      currentUser={currentUser}
      config={config} 
      chatHistory={myRecord.chatHistory} 
      setChatHistory={handleUpdateStudentHistory}
      analysisResult={myRecord.analysisResult}
      setAnalysisResult={handleUpdateAnalysis}
      onLogout={handleLogout}
    />
  );
};

export default App;