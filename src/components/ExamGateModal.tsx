import React from 'react';
import { BookOpen, Compass, Play, X, Clock, ShieldCheck } from 'lucide-react';
import { ExamSettings } from '../types/nusaquest';

interface ExamGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onChooseMaterials: () => void;
  onChooseStartExam: () => void;
  settings: ExamSettings;
  activePackageCount: number;
}

export const ExamGateModal: React.FC<ExamGateModalProps> = ({
  isOpen,
  onClose,
  onChooseMaterials,
  onChooseStartExam,
  settings,
  activePackageCount,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081C15]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exam-gate-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup gerbang ujian"
          className="absolute top-4 right-4 p-2 rounded-lg text-[#1B4332]/70 hover:text-[#1B4332] hover:bg-[#1B4332]/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 pr-8">
          <p className="text-xs font-semibold tracking-wide text-[#92400E] uppercase mb-1.5">
            Gerbang Ekspedisi TKA
          </p>
          <h2 id="exam-gate-title" className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332]">
            Pilih Jalur Petualanganmu
          </h2>
          <p className="text-sm text-[#1B4332]/80 mt-2 leading-relaxed">
            Pastikan kesiapan konsep HOTS (Level C4–C6) sebelum memasuki arena ujian platformer.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#1B4332]/80 pb-5 mb-6 border-b border-[#1B4332]/10">
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <Compass className="w-4 h-4 text-[#D97706]" />
            {activePackageCount} Paket Soal Aktif
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <Clock className="w-4 h-4 text-[#1B4332]" />
            Durasi {settings.durationMinutes} Menit
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5 font-medium tabular-nums">
            <ShieldCheck className="w-4 h-4 text-[#2D6A4F]" />
            Target KKM {settings.kkm}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={onChooseMaterials}
            className="text-left p-5 rounded-xl bg-white border border-[#1B4332]/15 hover:border-[#1B4332] hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#E9F5DB] text-[#1B4332] flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-[#2D6A4F] mb-1">Opsi A</p>
              <h3 className="font-display text-lg font-bold text-[#1B4332] mb-2">
                Baca Materi & Kisi-Kisi Terlebih Dahulu
              </h3>
              <p className="text-xs text-[#1B4332]/75 leading-relaxed">
                Pelajari ringkasan interaktif per bab atau buka dokumen asli sebelum memulai ujian.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4332] group-hover:underline">
              Buka Pustaka Materi
            </span>
          </button>

          <button
            type="button"
            onClick={onChooseStartExam}
            className="text-left p-5 rounded-xl bg-[#1B4332] text-[#FDF6E3] border border-[#1B4332] hover:bg-[#143326] hover:shadow-md transition-all group flex flex-col justify-between"
          >
            <div>
              <div className="w-11 h-11 rounded-xl bg-[#F59E0B] text-[#1B4332] flex items-center justify-center mb-4">
                <Play className="w-6 h-6 fill-current" />
              </div>
              <p className="text-xs font-semibold text-[#FDE68A] mb-1">Opsi B</p>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                Langsung Login & Mulai Ujian TKA
              </h3>
              <p className="text-xs text-[#FDF6E3]/80 leading-relaxed">
                Isi identitas peserta, dapatkan paket soal anti-contek otomatis, dan taklukkan Kotak Prasasti.
              </p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F59E0B] group-hover:underline">
              Lanjut Registrasi Siswa
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
