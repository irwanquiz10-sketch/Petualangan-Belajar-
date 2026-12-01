import React, { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, Clock, Lock, Play, ShieldAlert, X } from 'lucide-react';
import { CharacterId, ExamPackage, ExamSettings, StudentIdentity } from '../types/nusaquest';
import { formatClockHHMMSS, isWithinSchedule } from '../utils/helpers';
import { assignPackageForStudent } from '../utils/storage';
import { CHARACTER_META, CharacterAvatarSvg } from './ExpeditionArtwork';

interface StudentRegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ExamSettings;
  activePackages: ExamPackage[];
  distributionCounter: number;
  onStartGame: (identity: StudentIdentity, assignedPkg: ExamPackage) => void;
}

const CHARACTERS: CharacterId[] = ['penjelajah', 'ksatria', 'navigator', 'cendekia'];

export const StudentRegistrationModal: React.FC<StudentRegistrationModalProps> = ({
  isOpen,
  onClose,
  settings,
  activePackages,
  distributionCounter,
  onStartGame,
}) => {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [absen, setAbsen] = useState('');
  const [character, setCharacter] = useState<CharacterId>('penjelajah');
  const [now, setNow] = useState<Date>(() => new Date());
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, [isOpen]);

  const gateOpen = useMemo(() => isWithinSchedule(settings, now), [settings, now]);

  const previewPackage = useMemo(() => {
    if (activePackages.length === 0) return null;
    if (!absen.trim()) return activePackages[distributionCounter % activePackages.length];
    return assignPackageForStudent(absen.trim(), activePackages, distributionCounter);
  }, [absen, activePackages, distributionCounter]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!gateOpen) {
      setErrorMsg(
        `Gerbang ujian terkunci di luar jadwal akses (${settings.startTime} – ${settings.endTime}).`
      );
      return;
    }

    if (activePackages.length === 0 || !previewPackage) {
      setErrorMsg('Belum ada paket soal aktif. Hubungi guru atau admin.');
      return;
    }

    if (!name.trim() || !className.trim() || !absen.trim()) {
      setErrorMsg('Mohon lengkapi Nama Lengkap, Kelas, dan No. Absen / NIS.');
      return;
    }

    onStartGame(
      {
        name: name.trim(),
        className: className.trim(),
        absen: absen.trim(),
        character,
      },
      previewPackage
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#081C15]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-reg-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup form registrasi"
          className="absolute top-4 right-4 p-2 rounded-lg text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#1B4332]/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-5 pr-8">
          <p className="text-xs font-semibold text-[#D97706] mb-1">Identitas Peserta & Sesi Ujian</p>
          <h2 id="student-reg-title" className="font-display text-2xl font-bold text-[#1B4332]">
            Registrasi Petualang TKA
          </h2>
        </div>

        {/* Live Schedule & Duration Banner */}
        <div
          className={`rounded-xl p-4 mb-6 border ${
            gateOpen
              ? 'bg-white border-[#1B4332]/15 text-[#1B4332]'
              : 'bg-red-50 border-red-300 text-red-900'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold">
                {gateOpen ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-[#2D6A4F]" />
                    <span>Status Gerbang: TERBUKA</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4 text-red-600" />
                    <span>Status Gerbang: TERKUNCI (Di Luar Jadwal)</span>
                  </>
                )}
              </div>
              <p className="text-xs opacity-80">
                Durasi: <strong className="tabular-nums">{settings.durationMinutes} Menit</strong>
                {' · '}
                Jadwal:{' '}
                <strong className="tabular-nums">
                  {settings.scheduleEnabled ? `${settings.startTime} – ${settings.endTime}` : 'Bebas (24 Jam)'}
                </strong>
              </p>
            </div>
            <div className="text-right">
              <p className="text-[11px] opacity-70">Waktu Sistem</p>
              <p className="font-mono text-sm font-bold tabular-nums inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {formatClockHHMMSS(now)}
              </p>
            </div>
          </div>

          {!gateOpen && (
            <div className="mt-3 pt-3 border-t border-red-200 flex items-start gap-2 text-xs text-red-800">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                Ujian hanya dapat dimulai pada rentang pukul {settings.startTime} hingga {settings.endTime}. Silakan kembali saat jadwal dibuka atau hubungi guru pengawas.
              </span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="student-name" className="block text-xs font-semibold text-[#1B4332] mb-1.5">
                Nama Lengkap Siswa
              </label>
              <input
                id="student-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Nadia Kusuma Putri"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label htmlFor="student-class" className="block text-xs font-semibold text-[#1B4332] mb-1.5">
                Kelas
              </label>
              <input
                id="student-class"
                type="text"
                required
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Contoh: XII IPA 2 / XI-B"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>

            <div>
              <label htmlFor="student-absen" className="block text-xs font-semibold text-[#1B4332] mb-1.5">
                No. Absen / NIS
              </label>
              <input
                id="student-absen"
                type="text"
                required
                value={absen}
                onChange={(e) => setAbsen(e.target.value)}
                placeholder="Contoh: 14"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
              />
            </div>
          </div>

          {/* Character Selection */}
          <div>
            <p className="text-xs font-semibold text-[#1B4332] mb-2">Pilih Karakter Petualang</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {CHARACTERS.map((charId) => {
                const meta = CHARACTER_META[charId];
                const selected = character === charId;
                return (
                  <button
                    key={charId}
                    type="button"
                    onClick={() => setCharacter(charId)}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      selected
                        ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332] shadow-md'
                        : 'bg-white text-[#1B4332] border-[#1B4332]/15 hover:border-[#1B4332]/50'
                    }`}
                  >
                    <CharacterAvatarSvg character={charId} className="w-12 h-12" />
                    <span className="text-xs font-bold">{meta.name}</span>
                    <span className={`text-[11px] leading-tight ${selected ? 'text-[#FDE68A]' : 'text-[#1B4332]/65'}`}>
                      {meta.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Anti-Cheat Package Allocation Preview */}
          <div className="rounded-xl bg-[#E9F5DB]/70 border border-[#1B4332]/15 p-4 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#2D6A4F]">Distribusi Paket Anti-Contek Otomatis</p>
              <p className="text-sm font-bold text-[#1B4332] mt-0.5">
                {previewPackage ? `${previewPackage.code} — ${previewPackage.name}` : 'Tidak ada paket aktif'}
              </p>
              <p className="text-xs text-[#1B4332]/75 mt-0.5">
                Ditentukan otomatis dari No. Absen & urutan sesi agar antar siswa mendapat variasi paket berbeda.
              </p>
            </div>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#1B4332] bg-white border border-[#1B4332]/20 hover:bg-[#1B4332]/5 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!gateOpen || activePackages.length === 0}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-[#F59E0B] hover:bg-[#D97706] disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed text-[#1B4332] transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              Mulai Petualangan Ujian
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
