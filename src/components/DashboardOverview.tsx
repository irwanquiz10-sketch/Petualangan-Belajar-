import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Layers,
  Lock,
  Plus,
  Users,
} from 'lucide-react';
import {
  AdminSession,
  ExamPackage,
  ExamSettings,
  StudentResult,
  StudyMaterial,
  TeacherAccount,
} from '../types/nusaquest';
import { formatClockHHMMSS, isWithinSchedule } from '../utils/helpers';

type DashboardTab = 'overview' | 'time' | 'materials' | 'packages' | 'results' | 'analysis' | 'accounts';

interface DashboardOverviewProps {
  session: AdminSession;
  settings: ExamSettings;
  packages: ExamPackage[];
  materials: StudyMaterial[];
  results: StudentResult[];
  teachers: TeacherAccount[];
  now: Date;
  onNavigateTab: (tab: DashboardTab) => void;
  onSelectPackage: (pkgId: string) => void;
  onTogglePackageActive: (pkgId: string, nextActive: boolean) => void;
  onPreviewMaterial: (materialId: string) => void;
}

export const DashboardOverview: React.FC<DashboardOverviewProps> = ({
  session,
  settings,
  packages,
  materials,
  results,
  teachers,
  now,
  onNavigateTab,
  onSelectPackage,
  onTogglePackageActive,
  onPreviewMaterial,
}) => {
  const [chartMode, setChartMode] = useState<'activity' | 'levels'>(
    results.length > 0 ? 'activity' : 'levels'
  );

  const activePackages = useMemo(() => packages.filter((p) => p.active), [packages]);
  const totalQuestions = useMemo(
    () => packages.reduce((sum, p) => sum + p.questions.length, 0),
    [packages]
  );
  const totalChapters = useMemo(
    () => materials.reduce((sum, m) => sum + m.chapters.length, 0),
    [materials]
  );

  const passedCount = useMemo(
    () => results.filter((r) => r.score >= settings.kkm).length,
    [results, settings.kkm]
  );
  const remedialCount = Math.max(0, results.length - passedCount);
  const passRate = results.length > 0 ? Math.round((passedCount / results.length) * 100) : 0;
  const avgScore =
    results.length > 0
      ? Math.round(results.reduce((sum, r) => sum + r.score, 0) / results.length)
      : 0;

  const gateOpen = isWithinSchedule(settings, now);

  // Donut Chart Geometry (Radius 44, Circumference ~276.46)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const passedArc = results.length > 0 ? (passedCount / results.length) * circumference : 0;
  const remedialArc = results.length > 0 ? (remedialCount / results.length) * circumference : 0;

  // Week calendar strip centered around today
  const weekDays = useMemo(() => {
    const labels = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const currentDay = now.getDay();
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    const days: { label: string; dateNum: number; isToday: boolean; key: string }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(now);
      d.setDate(now.getDate() + mondayOffset + i);
      days.push({
        label: labels[d.getDay()],
        dateNum: d.getDate(),
        isToday: d.toDateString() === now.toDateString(),
        key: d.toISOString().slice(0, 10),
      });
    }
    return days;
  }, [now]);

  // 7-day student submission chart data
  const activityBars = useMemo(() => {
    const labels = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    const bars: { key: string; label: string; tuntas: number; remedial: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const dayPrefix = d.toISOString().slice(0, 10);
      const dayResults = results.filter((r) => r.completedAt.startsWith(dayPrefix));
      const tuntas = dayResults.filter((r) => r.score >= settings.kkm).length;
      const remedial = dayResults.length - tuntas;
      bars.push({
        key: dayPrefix,
        label: labels[d.getDay()],
        tuntas,
        remedial,
      });
    }
    return bars;
  }, [now, results, settings.kkm]);

  const maxActivityTotal = useMemo(
    () => Math.max(4, ...activityBars.map((b) => b.tuntas + b.remedial)),
    [activityBars]
  );

  // Level distribution bars across packages
  const levelBars = useMemo(() => {
    return packages.slice(0, 6).map((pkg) => {
      const c4 = pkg.questions.filter((q) => q.cognitiveLevel === 'C4').length;
      const c5 = pkg.questions.filter((q) => q.cognitiveLevel === 'C5').length;
      const c6 = pkg.questions.filter((q) => q.cognitiveLevel === 'C6').length;
      return {
        id: pkg.id,
        label: pkg.code,
        c4,
        c5,
        c6,
        total: pkg.questions.length,
      };
    });
  }, [packages]);

  const maxLevelTotal = useMemo(
    () => Math.max(10, ...levelBars.map((b) => b.total)),
    [levelBars]
  );

  // Kanban columns driven by real packages & materials
  const inactivePkgs = packages.filter((p) => !p.active);
  const incompletePkgs = packages.filter((p) => p.active && p.questions.length < 40);
  const readyPkgs = packages.filter((p) => p.active && p.questions.length >= 40);

  const progressBarColors = [
    'bg-[#2563EB]',
    'bg-[#7C3AED]',
    'bg-[#10B981]',
    'bg-[#F59E0B]',
  ];

  const recentParticipants = results.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Greeting Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            Selamat datang, {session.fullName}
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Pantau progres bank soal HOTS, materi belajar, jadwal akses, dan hasil ujian siswa secara real time.
          </p>
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white border border-slate-200/90 text-xs font-semibold text-slate-700 shadow-xs">
          <Calendar className="w-4 h-4 text-[#2563EB]" />
          <span className="font-mono tabular-nums">{formatClockHHMMSS(now)}</span>
          <span className="text-slate-300">|</span>
          <span className={gateOpen ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}>
            {gateOpen ? 'Gerbang Terbuka' : 'Gerbang Terkunci'}
          </span>
        </div>
      </div>

      {/* Row 1: 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={() => onNavigateTab('packages')}
          className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center gap-4 hover:border-[#2563EB]/50 transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-[#2563EB] text-white flex items-center justify-center shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Paket Soal Aktif</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {activePackages.length}
              </span>
              <span className="text-xs font-semibold text-emerald-600 tabular-nums">
                dari {packages.length} paket
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
              {totalQuestions} total butir soal
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('results')}
          className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center gap-4 hover:border-emerald-400 transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-[#10B981] text-white flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Siswa Tuntas (KKM {settings.kkm})</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {passedCount}
              </span>
              <span className="text-xs font-semibold text-emerald-600 tabular-nums">
                {passRate}% tuntas
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
              Rata-rata skor {avgScore}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('materials')}
          className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center gap-4 hover:border-amber-400 transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-[#F59E0B] text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Materi &amp; Kisi-Kisi</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {materials.length}
              </span>
              <span className="text-xs font-semibold text-amber-600 tabular-nums">
                {totalChapters} bab
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">Sajian interaktif siap baca</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab(session.role === 'superadmin' ? 'accounts' : 'results')}
          className="text-left bg-white rounded-2xl border border-slate-200/90 p-5 flex items-center gap-4 hover:border-violet-400 transition-colors"
        >
          <div className="w-12 h-12 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-slate-500">Total Peserta Ujian</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {results.length}
              </span>
              <span className="text-xs font-semibold text-violet-600 tabular-nums">
                {teachers.length} guru mitra
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
              Durasi {settings.durationMinutes} menit/sesi
            </p>
          </div>
        </button>
      </div>

      {/* Row 2: 3-Column Analytics Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Panel 1: Package Progress (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">Progres Paket Soal</h2>
            <button
              type="button"
              onClick={() => onNavigateTab('packages')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
            >
              Lihat Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {packages.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-500">
              Belum ada paket soal tersimpan.
            </div>
          ) : (
            <div className="space-y-3.5">
              {packages.slice(0, 4).map((pkg, idx) => {
                const target = 40;
                const pct = Math.min(100, Math.round((pkg.questions.length / target) * 100));
                const barClass = progressBarColors[idx % progressBarColors.length];
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    onClick={() => {
                      onSelectPackage(pkg.id);
                      onNavigateTab('packages');
                    }}
                    className="w-full text-left group space-y-1.5 rounded-xl p-2 -mx-2 hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-800 truncate group-hover:text-[#2563EB]">
                          {pkg.code} · {pkg.name}
                        </p>
                        <p className="text-[11px] text-slate-400 tabular-nums">
                          {pkg.questions.length}/{target} soal · {pkg.active ? 'Aktif' : 'Nonaktif'}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-slate-700 tabular-nums shrink-0">
                        {pct}%
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${barClass}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Panel 2: Tasks/Results Overview Donut (3 cols) */}
        <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">Ringkasan Hasil</h2>
            <span className="text-xs font-medium text-slate-400">KKM {settings.kkm}</span>
          </div>

          <div className="flex items-center justify-center py-1">
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90">
                <circle
                  cx="56"
                  cy="56"
                  r={radius}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="12"
                />
                {results.length > 0 && (
                  <>
                    <circle
                      cx="56"
                      cy="56"
                      r={radius}
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="12"
                      strokeDasharray={`${passedArc} ${circumference}`}
                      strokeLinecap="round"
                    />
                    {remedialArc > 0 && (
                      <circle
                        cx="56"
                        cy="56"
                        r={radius}
                        fill="none"
                        stroke="#93C5FD"
                        strokeWidth="12"
                        strokeDasharray={`${remedialArc} ${circumference}`}
                        strokeDashoffset={-passedArc}
                      />
                    )}
                  </>
                )}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                  {results.length}
                </span>
                <span className="text-[11px] font-medium text-slate-400">Total Peserta</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                Tuntas
              </span>
              <strong className="text-slate-900 tabular-nums">{passedCount}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-[#93C5FD]" />
                Remedial
              </span>
              <strong className="text-slate-900 tabular-nums">{remedialCount}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                Rata-rata Skor
              </span>
              <strong className="text-slate-900 tabular-nums">{avgScore}</strong>
            </div>
          </div>
        </div>

        {/* Panel 3: Weekly Schedule & Gate Window (4 cols) */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">Jadwal Minggu Ini</h2>
            <button
              type="button"
              onClick={() => onNavigateTab('time')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
            >
              Atur Waktu
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {weekDays.map((day) => (
              <div key={day.key} className="space-y-1">
                <p className="text-[11px] font-medium text-slate-400">{day.label}</p>
                <div
                  className={`mx-auto w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold tabular-nums ${
                    day.isToday ? 'bg-[#2563EB] text-white' : 'text-slate-700'
                  }`}
                >
                  {day.dateNum}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Clock className="w-4 h-4 text-[#2563EB] shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">Sesi Pengerjaan Ujian</p>
                  <p className="text-[11px] text-slate-400 tabular-nums">
                    {settings.scheduleEnabled
                      ? `${settings.startTime} – ${settings.endTime}`
                      : 'Akses Bebas 24 Jam'}
                  </p>
                </div>
              </div>
              <span className="font-bold text-slate-700 tabular-nums shrink-0">
                {settings.durationMinutes} mnt
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                {gateOpen ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                ) : (
                  <Lock className="w-4 h-4 text-rose-600 shrink-0" />
                )}
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">Status Gerbang Siswa</p>
                  <p className="text-[11px] text-slate-400">
                    {settings.hardCutoff ? 'Auto-kumpul aktif' : 'Toleransi selesai aktif'}
                  </p>
                </div>
              </div>
              <span
                className={`font-bold shrink-0 ${
                  gateOpen ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {gateOpen ? 'Terbuka' : 'Terkunci'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Layers className="w-4 h-4 text-amber-500 shrink-0" />
                <div className="min-w-0">
                  <p className="font-semibold text-slate-800 truncate">Rotasi Paket Anti-Contek</p>
                  <p className="text-[11px] text-slate-400">
                    {settings.shuffleOptions ? 'Acak opsi aktif' : 'Urutan opsi tetap'}
                  </p>
                </div>
              </div>
              <span className="font-bold text-slate-700 tabular-nums shrink-0">
                {activePackages.length} Paket
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: 2-Column Bento (Recent Students/Teachers + 7-Day Activity / Question Level Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Recent Participants / Team Teachers */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-base font-bold text-slate-900">
              {recentParticipants.length > 0 ? 'Peserta Ujian Terbaru' : 'Daftar Guru Mitra'}
            </h2>
            <button
              type="button"
              onClick={() =>
                onNavigateTab(
                  recentParticipants.length > 0
                    ? 'results'
                    : session.role === 'superadmin'
                      ? 'accounts'
                      : 'results'
                )
              }
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
            >
              Lihat Semua
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {recentParticipants.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentParticipants.map((res) => (
                <div key={res.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] font-bold text-xs flex items-center justify-center shrink-0">
                      {res.studentName.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">{res.studentName}</p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {res.className} · {res.packageName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-sm font-bold text-slate-900 tabular-nums">
                      {res.score}
                    </p>
                    <p
                      className={`text-[11px] font-semibold ${
                        res.status === 'TUNTAS' ? 'text-emerald-600' : 'text-amber-600'
                      }`}
                    >
                      {res.status === 'TUNTAS' ? 'Tuntas' : 'Remedial'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : teachers.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {teachers.slice(0, 5).map((t) => (
                <div key={t.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-[#EFF6FF] text-[#2563EB] font-bold text-xs flex items-center justify-center shrink-0">
                      {t.fullName.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 truncate">{t.fullName}</p>
                      <p className="text-[11px] text-slate-400 truncate">
                        @{t.username} · {t.school || 'Guru Mitra'}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-600 shrink-0">
                    Admin Guru
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center space-y-2">
              <p className="text-xs text-slate-500">
                Belum ada riwayat siswa atau guru mitra tambahan.
              </p>
              <button
                type="button"
                onClick={() => onNavigateTab('results')}
                className="text-xs font-semibold text-[#2563EB] hover:underline"
              >
                Buka Rekap Siswa
              </button>
            </div>
          )}
        </div>

        {/* Right: Stacked Bar Chart (Activity or Cognitive Levels) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-5 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold text-slate-900">
                {chartMode === 'activity' ? 'Aktivitas Ujian (7 Hari Terakhir)' : 'Sebaran Level Soal HOTS'}
              </h2>
              <p className="text-xs text-slate-400">
                {chartMode === 'activity'
                  ? 'Perbandingan peserta tuntas vs remedial harian'
                  : 'Komposisi soal C4, C5, dan C6 per paket'}
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setChartMode('activity')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  chartMode === 'activity'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                7 Hari
              </button>
              <button
                type="button"
                onClick={() => setChartMode('levels')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                  chartMode === 'levels'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                Level Soal
              </button>
            </div>
          </div>

          {chartMode === 'activity' ? (
            <div className="space-y-3">
              <div className="h-44 flex items-end gap-3 pt-4 px-2 border-b border-slate-100">
                {activityBars.map((bar) => {
                  const total = bar.tuntas + bar.remedial;
                  const totalPct = Math.round((total / maxActivityTotal) * 100);
                  const tuntasPct = total > 0 ? Math.round((bar.tuntas / total) * 100) : 0;
                  return (
                    <div key={bar.key} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] font-mono text-slate-400 tabular-nums">
                        {total > 0 ? total : ''}
                      </span>
                      <div className="w-full max-w-[34px] h-32 bg-slate-100/80 rounded-t-lg flex flex-col justify-end overflow-hidden">
                        {total > 0 && (
                          <div
                            className="w-full flex flex-col justify-end rounded-t-lg overflow-hidden"
                            style={{ height: `${Math.max(10, totalPct)}%` }}
                          >
                            <div
                              className="w-full bg-[#93C5FD]"
                              style={{ height: `${100 - tuntasPct}%` }}
                            />
                            <div
                              className="w-full bg-[#2563EB]"
                              style={{ height: `${tuntasPct}%` }}
                            />
                          </div>
                        )}
                      </div>
                      <span className="text-[11px] font-medium text-slate-500">{bar.label}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> Tuntas
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#93C5FD]" /> Remedial
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="h-44 flex items-end gap-3 pt-4 px-2 border-b border-slate-100">
                {levelBars.map((bar) => {
                  const totalPct = Math.round((bar.total / maxLevelTotal) * 100);
                  const c4Pct = bar.total > 0 ? Math.round((bar.c4 / bar.total) * 100) : 0;
                  const c5Pct = bar.total > 0 ? Math.round((bar.c5 / bar.total) * 100) : 0;
                  const c6Pct = Math.max(0, 100 - c4Pct - c5Pct);
                  return (
                    <div key={bar.id} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                      <span className="text-[10px] font-mono text-slate-500 tabular-nums">
                        {bar.total}
                      </span>
                      <div className="w-full max-w-[40px] h-32 bg-slate-100/80 rounded-t-lg flex flex-col justify-end overflow-hidden">
                        {bar.total > 0 && (
                          <div
                            className="w-full flex flex-col justify-end rounded-t-lg overflow-hidden"
                            style={{ height: `${Math.max(12, totalPct)}%` }}
                          >
                            <div className="w-full bg-[#BFDBFE]" style={{ height: `${c6Pct}%` }} />
                            <div className="w-full bg-[#60A5FA]" style={{ height: `${c5Pct}%` }} />
                            <div className="w-full bg-[#2563EB]" style={{ height: `${c4Pct}%` }} />
                          </div>
                        )}
                      </div>
                      <span className="text-[11px] font-semibold text-slate-600 truncate max-w-full">
                        {bar.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-5 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" /> C4 Analisis
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#60A5FA]" /> C5 Evaluasi
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#BFDBFE]" /> C6 Kreasi
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Row 4: 4-Column Kanban Readiness Board */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-bold text-slate-900">
              Papan Kesiapan Paket &amp; Materi Ujian
            </h2>
            <p className="text-xs text-slate-400">
              Kelola status aktivasi paket soal, kelengkapan 40 butir 4-level, serta materi pendukung.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('packages')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
          >
            Kelola Paket Lengkap
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {/* Column 1: Nonaktif */}
          <div className="bg-slate-50 rounded-xl border border-slate-200/70 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">Nonaktif</span>
              <span className="text-xs font-mono font-bold text-slate-500 tabular-nums">
                {inactivePkgs.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {inactivePkgs.length === 0 ? (
                <p className="text-[11px] text-slate-400 py-3 text-center">Semua paket aktif.</p>
              ) : (
                inactivePkgs.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-xl border border-slate-200/80 p-3 space-y-2"
                  >
                    <p className="text-xs font-bold text-slate-800 truncate">{pkg.name}</p>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {pkg.code} · {pkg.questions.length} Soal
                    </p>
                    <button
                      type="button"
                      onClick={() => onTogglePackageActive(pkg.id, true)}
                      className="w-full py-1.5 rounded-lg bg-slate-100 hover:bg-[#EFF6FF] hover:text-[#2563EB] text-xs font-semibold text-slate-700 transition-colors"
                    >
                      Aktifkan Paket
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 2: Perlu Dilengkapi */}
          <div className="bg-[#EFF6FF]/60 rounded-xl border border-blue-200/60 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-900">Perlu Soal (&lt; 40)</span>
              <span className="text-xs font-mono font-bold text-blue-600 tabular-nums">
                {incompletePkgs.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {incompletePkgs.length === 0 ? (
                <p className="text-[11px] text-slate-400 py-3 text-center">
                  Semua paket aktif sudah ≥ 40 soal.
                </p>
              ) : (
                incompletePkgs.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-xl border border-blue-200/80 p-3 space-y-2"
                  >
                    <p className="text-xs font-bold text-slate-800 truncate">{pkg.name}</p>
                    <p className="text-[11px] text-slate-500 tabular-nums">
                      {pkg.code} · {pkg.questions.length}/40 Soal
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectPackage(pkg.id);
                        onNavigateTab('packages');
                      }}
                      className="w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-blue-100 text-[#2563EB] text-xs font-semibold transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Tambah Soal
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 3: Materi & Kisi-Kisi */}
          <div className="bg-amber-50/60 rounded-xl border border-amber-200/60 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-900">Materi &amp; Kisi-Kisi</span>
              <span className="text-xs font-mono font-bold text-amber-700 tabular-nums">
                {materials.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {materials.slice(0, 3).map((mat) => (
                <div
                  key={mat.id}
                  className="bg-white rounded-xl border border-amber-200/80 p-3 space-y-2"
                >
                  <p className="text-xs font-bold text-slate-800 truncate">{mat.title}</p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {mat.category} · {mat.chapters.length} Bagian
                  </p>
                  <button
                    type="button"
                    onClick={() => onPreviewMaterial(mat.id)}
                    className="w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Pratinjau
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Siap Ujian */}
          <div className="bg-emerald-50/60 rounded-xl border border-emerald-200/60 p-3.5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-900">Siap Ujian (4 Level)</span>
              <span className="text-xs font-mono font-bold text-emerald-700 tabular-nums">
                {readyPkgs.length}
              </span>
            </div>
            <div className="space-y-2.5">
              {readyPkgs.length === 0 ? (
                <p className="text-[11px] text-slate-400 py-3 text-center">
                  Lengkapi paket hingga 40 soal.
                </p>
              ) : (
                readyPkgs.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="bg-white rounded-xl border border-emerald-200/80 p-3 flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-slate-800 truncate">{pkg.name}</p>
                      <p className="text-[11px] text-slate-500 tabular-nums">
                        {pkg.code} · {pkg.questions.length} Soal · Aktif
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPackage(pkg.id);
                          onNavigateTab('packages');
                        }}
                        className="mt-1.5 text-[11px] font-semibold text-[#2563EB] hover:underline"
                      >
                        Buka Detail Soal →
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
