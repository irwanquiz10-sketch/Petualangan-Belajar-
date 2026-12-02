import React, { useMemo, useState } from 'react';
import { Cloud, ExternalLink, Lock, LogIn, ShieldCheck, X } from 'lucide-react';
import { AdminSession, TeacherAccount } from '../types/nusaquest';
import { signInWithGoogleAdmin, verifyAdminCredentialsWithCloud } from '../utils/cloudSync';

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
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [googleErrorCode, setGoogleErrorCode] = useState<string | undefined>(undefined);

  const isInIframe = useMemo(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  }, []);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '/';

  if (!isOpen) return null;

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    setGoogleErrorCode(undefined);
    setGoogleLoading(true);
    try {
      const res = await signInWithGoogleAdmin();
      if (res.ok) {
        onLoginSuccess({
          role: res.role,
          username: res.username,
          fullName: res.fullName,
          email: res.email,
          isCloudSynced: true,
        });
      } else {
        setErrorMsg(res.message);
        setGoogleErrorCode(res.code);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setGoogleErrorCode(undefined);
    if (!username.trim() || !password) {
      setErrorMsg('Masukkan username dan kata sandi.');
      return;
    }

    setLoading(true);
    try {
      const res = await verifyAdminCredentialsWithCloud(username, password, teachers);
      if (res.ok) {
        setUsername('');
        setPassword('');
        onLoginSuccess({
          role: res.role,
          username: res.username,
          fullName: res.fullName,
          isCloudSynced: false,
        });
      } else {
        setErrorMsg(
          'Username atau kata sandi tidak sesuai. Pastikan Super Admin sudah menyimpan akun guru dengan Sinkron Cloud aktif.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const showNewTabHelper =
    Boolean(googleErrorCode && googleErrorCode !== 'auth/email-not-authorized') || isInIframe;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081C15]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-login-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-5 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal login guru"
          className="absolute top-4 right-4 p-2 rounded-lg text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#1B4332]/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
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

        <div className="bg-white rounded-xl border border-[#1B4332]/15 p-4 space-y-2.5">
          <p className="text-xs text-[#1B4332]/80 leading-relaxed">
            Gunakan akun Google Admin untuk menyinkronkan bank soal, materi, kisi-kisi, dan rekap nilai antara versi draf dan deploy secara otomatis.
          </p>
          <button
            type="button"
            disabled={googleLoading || loading}
            onClick={handleGoogleLogin}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm transition-colors"
          >
            <Cloud className="w-4 h-4" />
            {googleLoading ? 'Menghubungkan Google...' : 'Masuk dengan Google (Sync Cloud)'}
          </button>

          {showNewTabHelper && (
            <div className="pt-1 flex items-center justify-between gap-2 text-[11px] text-[#1B4332]/75">
              <span>Jika pop-up Google terblokir pratinjau:</span>
              <a
                href={currentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#D97706] hover:underline shrink-0"
              >
                Buka di Tab Baru
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#1B4332]/15 w-full" />
          <span className="bg-[#FDF6E3] px-3 text-[11px] font-semibold text-[#1B4332]/60 whitespace-nowrap">
            atau akun lokal / akun guru
          </span>
          <div className="border-t border-[#1B4332]/15 w-full" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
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
            <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 space-y-1.5">
              <p>{errorMsg}</p>
              {googleErrorCode && googleErrorCode !== 'auth/email-not-authorized' && (
                <a
                  href={currentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-bold text-red-800 underline"
                >
                  Buka Halaman Penuh di Tab Baru lalu Login Google
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          )}

          <button
            type="submit"
            disabled={loading || googleLoading}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] font-bold text-sm transition-colors"
          >
            <LogIn className="w-4 h-4" />
            {loading ? 'Memverifikasi...' : 'Masuk Akun Lokal'}
          </button>
        </form>
      </div>
    </div>
  );
};
