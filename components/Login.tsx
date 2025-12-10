import React, { useState } from 'react';
import { Shield, UserPlus, LogIn, User, Lock, Type } from 'lucide-react';
import { Role } from '../types';

interface LoginProps {
  onLogin: (username: string, password: string) => Promise<void>;
  onRegister: (username: string, password: string, name: string, role: Role) => Promise<void>;
}

const Login: React.FC<LoginProps> = ({ onLogin, onRegister }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [role, setRole] = useState<Role>('student');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (isRegistering) {
        if (!username || !password || !name) throw new Error("Vui lòng điền đầy đủ thông tin");
        await onRegister(username, password, name, role);
      } else {
        if (!username || !password) throw new Error("Vui lòng điền tên đăng nhập và mật khẩu");
        await onLogin(username, password);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-950">
      {/* Aurora Background Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-cyan-600/30 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="glass-panel p-8 rounded-2xl w-full max-w-md relative z-10 shadow-2xl border-t border-white/10">
        <div className="flex flex-col items-center mb-8">
          <div className="p-4 bg-gradient-to-tr from-cyan-500 to-blue-500 rounded-full mb-4 shadow-lg shadow-cyan-500/20">
            <Shield className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
            Digital Mind Shield
          </h1>
          <p className="text-slate-400 mt-2 text-sm text-center">
            {isRegistering ? "Tạo tài khoản mới" : "Đăng nhập vào hệ thống"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-200 text-sm text-center">
              {error}
            </div>
          )}

          {isRegistering && (
            <div className="space-y-4 animate-fade-in">
               <div className="relative">
                <Type className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Họ và tên hiển thị"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:ring-2 focus:ring-purple-500 outline-none"
                />
              </div>
              
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex-1 p-3 rounded-lg border transition-all ${
                    role === 'student' 
                      ? 'bg-cyan-600/20 border-cyan-500 text-cyan-400' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  Học Sinh
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex-1 p-3 rounded-lg border transition-all ${
                    role === 'teacher' 
                      ? 'bg-purple-600/20 border-purple-500 text-purple-400' 
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  Giáo Viên
                </button>
              </div>
            </div>
          )}

          <div className="relative">
            <User className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
            <input
              type="password"
              placeholder="Mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-slate-200 focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold py-3 rounded-lg shadow-lg shadow-cyan-500/20 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            {isRegistering ? (
              <>
                <UserPlus className="w-5 h-5" /> Đăng Ký
              </>
            ) : (
              <>
                <LogIn className="w-5 h-5" /> Đăng Nhập
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError(null);
            }}
            className="text-slate-400 hover:text-white text-sm transition-colors underline decoration-slate-700 underline-offset-4"
          >
            {isRegistering ? "Đã có tài khoản? Đăng nhập ngay" : "Chưa có tài khoản? Đăng ký mới"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;