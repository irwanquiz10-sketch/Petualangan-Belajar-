import React, { useState } from 'react';
import { Lock, LogIn, ShieldCheck, X } from 'lucide-react';
import { AdminSession, TeacherAccount } from '../types/nusaquest';
import { verifyAdminCredentials } from '../utils/storage';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  teachers: TeacherAccount[];
  onLoginSuccess: (session: AdminSession) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  teachers,
  onLoginSuccess,
}) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!username.trim() || !password) {
      setErrorMsg('Masukkan username dan kata sandi.');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyAdminCredentials(username, password, teachers);
      if (res.ok) {
        setUsername('');
        setPassword('');
        onLoginSuccess({
          role: res.role,
          username: res.username,
          fullName: res.fullName,
        });
      } else {
        setErrorMsg('Username atau kata sandi tidak sesuai.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081C15]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal login guru"
          className="absolute top-4 right-4 p-2 rounded-lg text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#1B4332]/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-[#1B4332] text-[#F59E0B] flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#D97706]">Portal Pendidik</p>
            <h2 id="admin-login-title" className="font-display text-xl font-bold text-[#1B4332]">
              Masuk Guru / Admin
            </h2>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="admin-username" className="block text-xs font-semibold text-[#1B4332] mb-1.5">
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Masukkan username akun"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-[#1B4332] mb-1.5">
              Kata Sandi
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#1B4332]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] font-bold text-sm transition-colors"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Memverifikasi...' : 'Masuk Dashboard'}
          </button>
        </form>
      </div>
    </div>
  );
};
