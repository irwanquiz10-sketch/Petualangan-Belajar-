import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Home,
  Layers,
  Lock,
  LogOut,
  Plus,
  Printer,
  Send,
  Shield,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  AdminSession,
  CognitiveLevel,
  ExamPackage,
  ExamSettings,
  QuestionType,
  StudentResult,
  StudyMaterial,
  TeacherAccount,
  TkaQuestion,
} from '../types/nusaquest';
import {
  computeItemAnalysis,
  downloadExcelTemplate,
  exportItemAnalysisToCsv,
  exportItemAnalysisToExcel,
  exportPackageToExcel,
  exportResultsToCsv,
  exportResultsToExcel,
  exportResultsToWord,
  parseImportedQuestionsFile,
} from '../utils/exportUtils';
import {
  formatClockHHMMSS,
  formatTimeMMSS,
  isSafeWebhookUrl,
  isWithinSchedule,
  sanitizeUrl,
  sha256Hex,
} from '../utils/helpers';

interface AdminDashboardProps {
  session: AdminSession;
  settings: ExamSettings;
  packages: ExamPackage[];
  materials: StudyMaterial[];
  results: StudentResult[];
  teachers: TeacherAccount[];
  webhookUrl: string;
  onUpdateSettings: (next: ExamSettings) => void;
  onUpdatePackages: (next: ExamPackage[]) => void;
  onUpdateMaterials: (next: StudyMaterial[]) => void;
  onClearResults: () => void;
  onUpdateTeachers: (next: TeacherAccount[]) => void;
  onUpdateWebhookUrl: (url: string) => void;
  onPreviewMaterial: (materialId: string) => void;
  onLogout: () => void;
  onBackHome: () => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', title: string, message?: string) => void;
}

type DashboardTab = 'time' | 'materials' | 'packages' | 'results' | 'analysis' | 'accounts';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  session,
  settings,
  packages,
  materials,
  results,
  teachers,
  webhookUrl,
  onUpdateSettings,
  onUpdatePackages,
  onUpdateMaterials,
  onClearResults,
  onUpdateTeachers,
  onUpdateWebhookUrl,
  onPreviewMaterial,
  onLogout,
  onBackHome,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('time');
  const [now, setNow] = useState<Date>(() => new Date());

  // Tab 1: Time settings local draft
  const [durationDraft, setDurationDraft] = useState<number>(settings.durationMinutes);
  const [scheduleEnabledDraft, setScheduleEnabledDraft] = useState<boolean>(settings.scheduleEnabled);
  const [startDraft, setStartDraft] = useState<string>(settings.startTime);
  const [endDraft, setEndDraft] = useState<string>(settings.endTime);
  const [hardCutoffDraft, setHardCutoffDraft] = useState<boolean>(settings.hardCutoff);

  // Tab 2: Add Material state
  const [matTitle, setMatTitle] = useState('');
  const [matCategory, setMatCategory] = useState<'Materi' | 'Kisi-Kisi'>('Materi');
  const [matDesc, setMatDesc] = useState('');
  const [matType, setMatType] = useState<'gdrive' | 'pdf' | 'image' | 'html'>('gdrive');
  const [matUrl, setMatUrl] = useState('');
  const [matHtml, setMatHtml] = useState('');
  const [matChapterTitle, setMatChapterTitle] = useState('');
  const [matChapterSummary, setMatChapterSummary] = useState('');
  const [confirmDeleteMatId, setConfirmDeleteMatId] = useState<string | null>(null);

  // Tab 3: Packages & Questions state
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages[0]?.id || '');
  const [newPkgName, setNewPkgName] = useState('');
  const [newPkgCode, setNewPkgCode] = useState('');
  const [showManualForm, setShowManualForm] = useState(false);
  const [qType, setQType] = useState<QuestionType>('PG');
  const [qLevel, setQLevel] = useState<CognitiveLevel>('C4');
  const [qTopic, setQTopic] = useState('');
  const [qStimulus, setQStimulus] = useState('');
  const [qText, setQText] = useState('');
  const [qOpts, setQOpts] = useState(['', '', '', '', '']);
  const [qCorrectStr, setQCorrectStr] = useState('A');
  const [qExplain, setQExplain] = useState('');

  // Tab 4: Results state
  const [searchResult, setSearchResult] = useState('');
  const [confirmClearResults, setConfirmClearResults] = useState(false);

  // Tab 5: Analysis state
  const [analysisPkgId, setAnalysisPkgId] = useState<string>(packages[0]?.id || '');

  // Tab 6: Accounts & Webhook
  const [tUsername, setTUsername] = useState('');
  const [tFullName, setTFullName] = useState('');
  const [tSchool, setTSchool] = useState('');
  const [tPassword, setTPassword] = useState('');
  const [webhookDraft, setWebhookDraft] = useState(webhookUrl);
  const [testingWebhook, setTestingWebhook] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const draftSettingsPreview: ExamSettings = useMemo(
    () => ({
      ...settings,
      durationMinutes: Math.max(1, Math.min(300, Number(durationDraft) || 45)),
      scheduleEnabled: scheduleEnabledDraft,
      startTime: startDraft,
      endTime: endDraft,
      hardCutoff: hardCutoffDraft,
    }),
    [durationDraft, endDraft, hardCutoffDraft, scheduleEnabledDraft, settings, startDraft]
  );

  const previewGateOpen = isWithinSchedule(draftSettingsPreview, now);

  const handleSaveTimeSettings = () => {
    onUpdateSettings(draftSettingsPreview);
    onNotify('success', 'Pengaturan Waktu Disimpan', 'Durasi dan jadwal ujian telah diperbarui.');
  };

  const handleFileUploadMaterial = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      onNotify('error', 'Ukuran Berkas Terlalu Besar', 'Maksimal ukuran file PDF/gambar adalah 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setMatUrl(reader.result);
        setMatType(file.type.includes('pdf') ? 'pdf' : 'image');
        onNotify('success', 'Berkas Siap', `${file.name} berhasil dimuat.`);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim()) {
      onNotify('warning', 'Judul Wajib Diisi', 'Masukkan judul materi atau kisi-kisi.');
      return;
    }
    if ((matType === 'gdrive' || matType === 'pdf' || matType === 'image') && !sanitizeUrl(matUrl)) {
      onNotify('error', 'Tautan / Berkas Tidak Valid', 'Masukkan URL http/https yang valid atau unggah file.');
      return;
    }

    const newMat: StudyMaterial = {
      id: `mat-${Date.now()}`,
      title: matTitle.trim(),
      category: matCategory,
      description: matDesc.trim() || 'Materi pembelajaran resmi NusaQuest TKA.',
      documentType: matType,
      documentUrl: matType !== 'html' ? matUrl.trim() : undefined,
      htmlContent: matType === 'html' ? matHtml.trim() : undefined,
      chapters:
        matChapterTitle.trim() && matChapterSummary.trim()
          ? [
              {
                id: `ch-${Date.now()}`,
                title: matChapterTitle.trim(),
                summary: matChapterSummary.trim(),
                keyPoints: [],
              },
            ]
          : [],
      createdAt: new Date().toISOString(),
    };

    onUpdateMaterials([newMat, ...materials]);
    setMatTitle('');
    setMatDesc('');
    setMatUrl('');
    setMatHtml('');
    setMatChapterTitle('');
    setMatChapterSummary('');
    onNotify('success', 'Materi Ditambahkan', newMat.title);
  };

  const handleImportQuestions = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseImportedQuestionsFile(file);
      if (parsed.length === 0) {
        onNotify('warning', 'File Kosong', 'Tidak ditemukan soal valid pada berkas tersebut.');
        return;
      }
      const targetPkg = packages.find((p) => p.id === selectedPkgId);
      if (targetPkg) {
        const updated = packages.map((p) =>
          p.id === targetPkg.id ? { ...p, questions: [...p.questions, ...parsed] } : p
        );
        onUpdatePackages(updated);
        onNotify(
          'success',
          'Impor Soal Berhasil',
          `${parsed.length} soal ditambahkan ke ${targetPkg.code}.`
        );
      }
    } catch {
      onNotify('error', 'Gagal Membaca Berkas', 'Pastikan format Excel/CSV/JSON sesuai template.');
    } finally {
      e.target.value = '';
    }
  };

  const handleCreatePackage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPkgName.trim() || !newPkgCode.trim()) return;
    const created: ExamPackage = {
      id: `pkg-${Date.now()}`,
      code: newPkgCode.trim().toUpperCase(),
      name: newPkgName.trim(),
      description: 'Paket soal tambahan yang dikelola oleh guru/admin.',
      active: true,
      questions: [],
    };
    onUpdatePackages([...packages, created]);
    setSelectedPkgId(created.id);
    setNewPkgName('');
    setNewPkgCode('');
    onNotify('success', 'Paket Baru Dibuat', created.name);
  };

  const handleAddManualQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    const targetPkg = packages.find((p) => p.id === selectedPkgId);
    if (!targetPkg) return;
    if (!qText.trim()) {
      onNotify('warning', 'Pertanyaan Kosong', 'Isi teks pertanyaan terlebih dahulu.');
      return;
    }

    const cleanOpts =
      qType === 'BS'
        ? ['Benar', 'Salah']
        : qOpts.map((o) => o.trim()).filter((o) => o.length > 0);
    if (cleanOpts.length < 2) {
      onNotify('warning', 'Opsi Kurang', 'Isi minimal 2 opsi jawaban.');
      return;
    }

    const letterMap: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4, BENAR: 0, SALAH: 1 };
    const correctIndices = qCorrectStr
      .toUpperCase()
      .split(/[,;\s]+/)
      .map((k) => letterMap[k])
      .filter((n) => typeof n === 'number' && n >= 0 && n < cleanOpts.length);

    if (correctIndices.length === 0) {
      onNotify('warning', 'Kunci Jawaban Tidak Valid', 'Gunakan huruf A–E (contoh: A atau A,B).');
      return;
    }

    const newQ: TkaQuestion = {
      id: `q-${Date.now()}`,
      type: qType,
      cognitiveLevel: qLevel,
      topic: qTopic.trim() || 'Materi Sejarah',
      stimulus: qStimulus.trim(),
      question: qText.trim(),
      options: cleanOpts,
      correctIndices,
      explanation: qExplain.trim() || 'Pembahasan ditambahkan oleh pengajar.',
    };

    onUpdatePackages(
      packages.map((p) =>
        p.id === targetPkg.id ? { ...p, questions: [...p.questions, newQ] } : p
      )
    );

    setQTopic('');
    setQStimulus('');
    setQText('');
    setQOpts(['', '', '', '', '']);
    setQExplain('');
    setShowManualForm(false);
    onNotify('success', 'Soal Ditambahkan', `Ditambahkan ke ${targetPkg.code}.`);
  };

  const handleAddTeacher = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tUsername.trim() || !tFullName.trim() || !tPassword) {
      onNotify('warning', 'Data Belum Lengkap', 'Lengkapi username, nama guru, dan kata sandi.');
      return;
    }
    const exists = teachers.some(
      (t) => t.username.toLowerCase() === tUsername.trim().toLowerCase()
    );
    if (exists || tUsername.trim().toLowerCase() === 'admin') {
      onNotify('error', 'Username Sudah Dipakai', 'Pilih username guru yang lain.');
      return;
    }
    const passwordHash = await sha256Hex(tPassword);
    const created: TeacherAccount = {
      id: `tch-${Date.now()}`,
      username: tUsername.trim(),
      fullName: tFullName.trim(),
      school: tSchool.trim() || 'Sekolah Mitra',
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    onUpdateTeachers([...teachers, created]);
    setTUsername('');
    setTFullName('');
    setTSchool('');
    setTPassword('');
    onNotify('success', 'Akun Guru Ditambahkan', created.fullName);
  };

  const handleSaveWebhook = () => {
    const trimmed = webhookDraft.trim();
    if (trimmed && !isSafeWebhookUrl(trimmed)) {
      onNotify(
        'error',
        'URL Webhook Tidak Valid',
        'Gunakan URL HTTPS publik yang valid (misalnya Google Apps Script Web App).'
      );
      return;
    }
    onUpdateWebhookUrl(trimmed);
    onNotify('success', 'URL Webhook Disimpan', trimmed ? 'Integrasi siap diuji.' : 'Webhook dikosongkan.');
  };

  const handleTestWebhook = async () => {
    const trimmed = webhookDraft.trim();
    if (!trimmed || !isSafeWebhookUrl(trimmed)) {
      onNotify('error', 'URL Webhook Tidak Valid', 'Simpan URL HTTPS yang valid terlebih dahulu.');
      return;
    }
    setTestingWebhook(true);
    try {
      await fetch(trimmed, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type: 'NUSAQUEST_WEBHOOK_TEST',
          timestamp: new Date().toISOString(),
          sender: session.fullName,
        }),
      });
      onNotify(
        'success',
        'Permintaan Uji Terkirim',
        'Payload uji dikirim ke Google Sheets Webhook. Periksa log spreadsheet Anda.'
      );
    } catch {
      onNotify('error', 'Gagal Menghubungi Webhook', 'Periksa koneksi atau izin akses Web App.');
    } finally {
      setTestingWebhook(false);
    }
  };

  const filteredResults = results.filter(
    (r) =>
      r.studentName.toLowerCase().includes(searchResult.toLowerCase()) ||
      r.className.toLowerCase().includes(searchResult.toLowerCase()) ||
      r.packageName.toLowerCase().includes(searchResult.toLowerCase())
  );

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const analysisPkg = packages.find((p) => p.id === analysisPkgId) || packages[0];
  const analysisRows = useMemo(
    () => (analysisPkg ? computeItemAnalysis(analysisPkg, results) : []),
    [analysisPkg, results]
  );

  const tabs: { id: DashboardTab; label: string; icon: React.ReactNode; superOnly?: boolean }[] = [
    { id: 'time', label: 'Waktu Ujian', icon: <Clock className="w-4 h-4" /> },
    { id: 'materials', label: 'Materi & Kisi-Kisi', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'packages', label: 'Multi-Paket Soal', icon: <Layers className="w-4 h-4" /> },
    { id: 'results', label: 'Rekap Siswa', icon: <FileSpreadsheet className="w-4 h-4" /> },
    { id: 'analysis', label: 'Analisis Butir', icon: <BarChart3 className="w-4 h-4" /> },
    {
      id: 'accounts',
      label: 'Akun & Webhook',
      icon: <Users className="w-4 h-4" />,
      superOnly: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FDF6E3] text-[#1B4332]">
      {/* Top Bar */}
      <header className="bg-[#1B4332] text-[#FDF6E3] border-b border-[#2D6A4F] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F59E0B] text-[#1B4332] flex items-center justify-center font-display font-bold">
              NQ
            </div>
            <div>
              <h1 className="font-display text-lg font-bold leading-tight">Dashboard Guru & Admin</h1>
              <p className="text-xs text-[#FDE68A]">
                {session.fullName} · {session.role === 'superadmin' ? 'Super Admin Utama' : 'Admin Guru'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Home className="w-4 h-4" />
              Beranda
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Tab Strip */}
        <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 no-print" aria-label="Menu dashboard">
          {tabs
            .filter((t) => !t.superOnly || session.role === 'superadmin')
            .map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors border ${
                    active
                      ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                      : 'bg-white text-[#1B4332] border-[#1B4332]/15 hover:bg-[#E9F5DB]'
                  }`}
                >
                  {t.icon}
                  {t.label}
                </button>
              );
            })}
        </nav>

        {/* TAB 1: PENGATURAN WAKTU UJIAN */}
        {activeTab === 'time' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold">Pengaturan Durasi & Jadwal Akses</h2>
                <p className="text-xs text-[#1B4332]/75 mt-1">
                  Kontrol waktu pengerjaan siswa serta pembatasan rentang jam akses gerbang ujian.
                </p>
              </div>

              <div className="space-y-3">
                <label htmlFor="duration-input" className="block text-xs font-bold">
                  Durasi Pengerjaan Ujian (Menit) — 1 s.d. 300 Menit
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="duration-input"
                    type="number"
                    min={1}
                    max={300}
                    value={durationDraft}
                    onChange={(e) => setDurationDraft(Math.max(1, Math.min(300, Number(e.target.value) || 1)))}
                    className="w-28 px-3.5 py-2 rounded-xl border border-[#1B4332]/20 font-mono text-sm font-bold tabular-nums"
                  />
                  {[15, 30, 45, 60, 90].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationDraft(m)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                        durationDraft === m
                          ? 'bg-[#F59E0B] text-[#1B4332] border-[#D97706]'
                          : 'bg-[#FDF6E3] text-[#1B4332] border-[#1B4332]/15 hover:bg-[#E9F5DB]'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#1B4332]/10 space-y-4">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={scheduleEnabledDraft}
                    onChange={(e) => setScheduleEnabledDraft(e.target.checked)}
                    className="w-4 h-4 accent-[#1B4332]"
                  />
                  <span className="text-sm font-semibold">Aktifkan Batas Jam Akses (Jam Awal – Jam Akhir)</span>
                </label>

                {scheduleEnabledDraft && (
                  <div className="grid sm:grid-cols-2 gap-4 bg-[#FDF6E3]/60 p-4 rounded-xl border border-[#1B4332]/10">
                    <div>
                      <label htmlFor="start-time" className="block text-xs font-semibold mb-1">
                        Jam Awal
                      </label>
                      <input
                        id="start-time"
                        type="time"
                        value={startDraft}
                        onChange={(e) => setStartDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 font-mono text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="end-time" className="block text-xs font-semibold mb-1">
                        Jam Akhir
                      </label>
                      <input
                        id="end-time"
                        type="time"
                        value={endDraft}
                        onChange={(e) => setEndDraft(e.target.value)}
                        className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 font-mono text-sm"
                      />
                    </div>
                    <label className="sm:col-span-2 flex items-center gap-2.5 cursor-pointer text-xs font-medium">
                      <input
                        type="checkbox"
                        checked={hardCutoffDraft}
                        onChange={(e) => setHardCutoffDraft(e.target.checked)}
                        className="w-4 h-4 accent-[#1B4332]"
                      />
                      <span>Hard Cutoff Otomatis (kumpulkan ujian siswa otomatis saat melewati Jam Akhir)</span>
                    </label>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleSaveTimeSettings}
                className="px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-sm font-bold transition-colors"
              >
                Simpan Pengaturan Waktu
              </button>
            </div>

            {/* Live Status Preview Panel */}
            <aside className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#FDE68A]">Pratinjau Status Waktu Sistem</p>
                <div className="bg-white/10 rounded-xl p-4 text-center">
                  <p className="text-xs opacity-75 mb-1">Waktu Lokal Saat Ini</p>
                  <p className="font-mono text-3xl font-bold tabular-nums text-[#F59E0B]">
                    {formatClockHHMMSS(now)}
                  </p>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="opacity-75">Durasi Sesi</span>
                    <strong className="tabular-nums">{draftSettingsPreview.durationMinutes} Menit</strong>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="opacity-75">Jendela Akses</span>
                    <strong className="tabular-nums">
                      {draftSettingsPreview.scheduleEnabled
                        ? `${draftSettingsPreview.startTime} – ${draftSettingsPreview.endTime}`
                        : 'Bebas (24 Jam)'}
                    </strong>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="opacity-75">Status Gerbang Siswa</span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold ${
                        previewGateOpen ? 'bg-emerald-500/25 text-emerald-200' : 'bg-red-500/30 text-red-200'
                      }`}
                    >
                      {previewGateOpen ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                      {previewGateOpen ? 'TERBUKA' : 'TERKUNCI'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-[#FDF6E3]/70 leading-relaxed">
                Perubahan langsung tercermin pada banner beranda dan form registrasi siswa setelah disimpan.
              </p>
            </aside>
          </div>
        )}

        {/* TAB 2: MATERI & KISI-KISI */}
        {activeTab === 'materials' && (
          <div className="grid lg:grid-cols-5 gap-6">
            <form
              onSubmit={handleAddMaterial}
              className="lg:col-span-2 bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-xl font-bold">Tambah Materi / Kisi-Kisi</h2>

              <div>
                <label className="block text-xs font-semibold mb-1">Kategori</label>
                <select
                  value={matCategory}
                  onChange={(e) => setMatCategory(e.target.value as 'Materi' | 'Kisi-Kisi')}
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm bg-[#FDF6E3]/40"
                >
                  <option value="Materi">Materi Pembelajaran</option>
                  <option value="Kisi-Kisi">Kisi-Kisi Ujian TKA</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Judul Dokumen</label>
                <input
                  type="text"
                  required
                  value={matTitle}
                  onChange={(e) => setMatTitle(e.target.value)}
                  placeholder="Contoh: Kisi-Kisi Sejarah Nasional 2026"
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  value={matDesc}
                  onChange={(e) => setMatDesc(e.target.value)}
                  placeholder="Ringkasan singkat isi materi..."
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Sumber Dokumen Asli</label>
                <select
                  value={matType}
                  onChange={(e) => setMatType(e.target.value as StudyMaterial['documentType'])}
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm bg-[#FDF6E3]/40"
                >
                  <option value="gdrive">Tautan Google Drive / URL Web</option>
                  <option value="pdf">Unggah File PDF / URL PDF</option>
                  <option value="image">Unggah Gambar / Infografis</option>
                  <option value="html">Konten Teks / HTML Ringkas</option>
                </select>
              </div>

              {matType === 'html' ? (
                <div>
                  <label className="block text-xs font-semibold mb-1">Konten Teks / HTML</label>
                  <textarea
                    rows={4}
                    value={matHtml}
                    onChange={(e) => setMatHtml(e.target.value)}
                    placeholder="<h3>Judul</h3><p>Isi materi...</p>"
                    className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm font-mono"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="block text-xs font-semibold">URL atau Unggah File (PDF/Gambar)</label>
                  <input
                    type="text"
                    value={matUrl}
                    onChange={(e) => setMatUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                  />
                  {(matType === 'pdf' || matType === 'image') && (
                    <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#1B4332]/20 text-xs font-semibold cursor-pointer hover:bg-[#E9F5DB]">
                      <Upload className="w-3.5 h-3.5" />
                      Pilih File Lokal (Maks 3 MB)
                      <input
                        type="file"
                        accept={matType === 'pdf' ? 'application/pdf' : 'image/*'}
                        onChange={handleFileUploadMaterial}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              )}

              <div className="pt-2 border-t border-[#1B4332]/10 space-y-2">
                <p className="text-xs font-bold text-[#2D6A4F]">Bab Sajian Interaktif (Opsional)</p>
                <input
                  type="text"
                  value={matChapterTitle}
                  onChange={(e) => setMatChapterTitle(e.target.value)}
                  placeholder="Judul Bab (mis. Bab 1: Konsep Dasar)"
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                />
                <textarea
                  rows={2}
                  value={matChapterSummary}
                  onChange={(e) => setMatChapterSummary(e.target.value)}
                  placeholder="Ringkasan materi untuk tampilan akordeon..."
                  className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-sm font-bold transition-colors"
              >
                <Plus className="w-4 h-4" />
                Simpan Materi
              </button>
            </form>

            <div className="lg:col-span-3 space-y-3">
              <h2 className="font-display text-xl font-bold">Daftar Materi & Kisi-Kisi ({materials.length})</h2>
              {materials.map((mat) => (
                <div
                  key={mat.id}
                  className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#D97706]">
                      {mat.category} · Tipe {mat.documentType.toUpperCase()} · {mat.chapters.length} Bab
                    </p>
                    <h3 className="font-display text-lg font-bold truncate">{mat.title}</h3>
                    <p className="text-xs text-[#1B4332]/75 line-clamp-2 mt-1">{mat.description}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onPreviewMaterial(mat.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332]"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Pratinjau
                    </button>

                    {confirmDeleteMatId === mat.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateMaterials(materials.filter((m) => m.id !== mat.id));
                            setConfirmDeleteMatId(null);
                            onNotify('info', 'Materi Dihapus', mat.title);
                          }}
                          className="px-2.5 py-2 rounded-xl text-xs font-bold bg-red-600 text-white"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteMatId(null)}
                          className="px-2.5 py-2 rounded-xl text-xs font-semibold bg-gray-100 text-gray-700"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteMatId(mat.id)}
                        aria-label={`Hapus ${mat.title}`}
                        className="p-2 rounded-xl text-red-700 bg-red-50 hover:bg-red-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: MULTI-PAKET SOAL */}
        {activeTab === 'packages' && (
          <div className="space-y-6">
            {/* Global Session Question Settings */}
            <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2.5 text-sm font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.shuffleOptions}
                    onChange={(e) => {
                      onUpdateSettings({ ...settings, shuffleOptions: e.target.checked });
                      onNotify('info', 'Acak Opsi Diperbarui');
                    }}
                    className="w-4 h-4 accent-[#1B4332]"
                  />
                  Acak Opsi Jawaban (A–E)
                </label>

                <div className="flex items-center gap-2">
                  <label htmlFor="q-per-session" className="text-sm font-semibold">
                    Jumlah Soal per Sesi:
                  </label>
                  <input
                    id="q-per-session"
                    type="number"
                    min={0}
                    max={50}
                    value={settings.questionsPerSession}
                    onChange={(e) =>
                      onUpdateSettings({
                        ...settings,
                        questionsPerSession: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-[#1B4332]/20 font-mono text-sm tabular-nums"
                  />
                  <span className="text-xs text-[#1B4332]/65">(0 = semua soal paket)</span>
                </div>
              </div>

              <button
                type="button"
                onClick={downloadExcelTemplate}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332] text-xs font-bold"
              >
                <Download className="w-4 h-4" />
                Unduh Template Excel (.xlsx)
              </button>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Package List & New Package */}
              <div className="space-y-4">
                <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 space-y-3">
                  <h3 className="font-display text-lg font-bold">Daftar Paket Soal</h3>
                  <div className="space-y-2.5">
                    {packages.map((pkg) => {
                      const isSel = pkg.id === selectedPkg?.id;
                      return (
                        <div
                          key={pkg.id}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                            isSel
                              ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                              : 'bg-[#FDF6E3]/50 text-[#1B4332] border-[#1B4332]/15 hover:bg-[#E9F5DB]/50'
                          }`}
                          onClick={() => setSelectedPkgId(pkg.id)}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">{pkg.code}</span>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onUpdatePackages(
                                  packages.map((p) =>
                                    p.id === pkg.id ? { ...p, active: !p.active } : p
                                  )
                                );
                              }}
                              className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                pkg.active
                                  ? 'bg-emerald-500 text-white'
                                  : 'bg-gray-300 text-gray-700'
                              }`}
                            >
                              {pkg.active ? 'Aktif' : 'Nonaktif'}
                            </button>
                          </div>
                          <p className="font-semibold text-sm mt-1">{pkg.name}</p>
                          <p className={`text-xs mt-0.5 ${isSel ? 'text-[#FDE68A]' : 'text-[#1B4332]/70'}`}>
                            {pkg.questions.length} Butir Soal
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <form
                  onSubmit={handleCreatePackage}
                  className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 space-y-3"
                >
                  <h4 className="font-display text-base font-bold">Buat Paket Baru</h4>
                  <input
                    type="text"
                    required
                    value={newPkgCode}
                    onChange={(e) => setNewPkgCode(e.target.value)}
                    placeholder="Kode Paket (mis. PKT-D)"
                    className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={newPkgName}
                    onChange={(e) => setNewPkgName(e.target.value)}
                    placeholder="Nama Paket Soal"
                    className="w-full px-3 py-2 rounded-xl border border-[#1B4332]/20 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold"
                  >
                    + Tambah Paket
                  </button>
                </form>
              </div>

              {/* Selected Package Details & Import/Manual */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-5">
                {selectedPkg ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1B4332]/10">
                      <div>
                        <p className="text-xs font-bold text-[#D97706]">{selectedPkg.code}</p>
                        <h3 className="font-display text-xl font-bold">{selectedPkg.name}</h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          Impor Excel/CSV/JSON
                          <input
                            type="file"
                            accept=".xlsx,.xls,.csv,.json"
                            onChange={handleImportQuestions}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => exportPackageToExcel(selectedPkg)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332] text-xs font-bold"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Ekspor Excel
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowManualForm((s) => !s)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Soal Manual
                        </button>
                      </div>
                    </div>

                    {showManualForm && (
                      <form
                        onSubmit={handleAddManualQuestion}
                        className="bg-[#FDF6E3]/80 border border-[#1B4332]/15 rounded-xl p-4 space-y-3"
                      >
                        <div className="grid sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-xs font-semibold mb-1">Tipe Soal</label>
                            <select
                              value={qType}
                              onChange={(e) => setQType(e.target.value as QuestionType)}
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 text-xs font-semibold"
                            >
                              <option value="PG">Pilihan Ganda (PG)</option>
                              <option value="PGK">PG Kompleks (PGK)</option>
                              <option value="BS">Benar / Salah (BS)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Level Kognitif</label>
                            <select
                              value={qLevel}
                              onChange={(e) => setQLevel(e.target.value as CognitiveLevel)}
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 text-xs font-semibold"
                            >
                              <option value="C4">C4 (Menganalisis)</option>
                              <option value="C5">C5 (Mengevaluasi)</option>
                              <option value="C6">C6 (Mencipta)</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Topik</label>
                            <input
                              type="text"
                              value={qTopic}
                              onChange={(e) => setQTopic(e.target.value)}
                              placeholder="Topik sejarah"
                              className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                            />
                          </div>
                        </div>

                        <textarea
                          rows={2}
                          value={qStimulus}
                          onChange={(e) => setQStimulus(e.target.value)}
                          placeholder="Stimulus / kutipan sumber sejarah (opsional)..."
                          className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                        />
                        <textarea
                          rows={2}
                          required
                          value={qText}
                          onChange={(e) => setQText(e.target.value)}
                          placeholder="Teks pertanyaan HOTS..."
                          className="w-full px-3 py-2 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                        />

                        {qType !== 'BS' && (
                          <div className="grid sm:grid-cols-2 gap-2">
                            {['A', 'B', 'C', 'D', 'E'].map((ltr, idx) => (
                              <input
                                key={ltr}
                                type="text"
                                value={qOpts[idx]}
                                onChange={(e) => {
                                  const next = [...qOpts];
                                  next[idx] = e.target.value;
                                  setQOpts(next);
                                }}
                                placeholder={`Opsi ${ltr}`}
                                className="px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                              />
                            ))}
                          </div>
                        )}

                        <div className="grid sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold mb-1">
                              Kunci ({qType === 'BS' ? 'Benar / Salah' : qType === 'PGK' ? 'Misal: A,B' : 'Misal: A'})
                            </label>
                            <input
                              type="text"
                              value={qCorrectStr}
                              onChange={(e) => setQCorrectStr(e.target.value)}
                              className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs font-bold"
                            />
                          </div>
                          <div>
                            <label className="block text-xs font-semibold mb-1">Pembahasan</label>
                            <input
                              type="text"
                              value={qExplain}
                              onChange={(e) => setQExplain(e.target.value)}
                              placeholder="Penjelasan jawaban benar..."
                              className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setShowManualForm(false)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#1B4332]/20"
                          >
                            Tutup
                          </button>
                          <button
                            type="submit"
                            className="px-4 py-1.5 rounded-lg text-xs font-bold bg-[#1B4332] text-[#FDF6E3]"
                          >
                            Simpan Butir Soal
                          </button>
                        </div>
                      </form>
                    )}

                    <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
                      {selectedPkg.questions.map((q, idx) => (
                        <div
                          key={q.id}
                          className="p-4 rounded-xl bg-[#FDF6E3]/50 border border-[#1B4332]/10 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-semibold text-[#D97706]">
                              No. {idx + 1} · {q.type} · {q.cognitiveLevel} · {q.topic}
                            </p>
                            <p className="text-sm font-medium text-[#1B4332]">{q.question}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onUpdatePackages(
                                packages.map((p) =>
                                  p.id === selectedPkg.id
                                    ? { ...p, questions: p.questions.filter((item) => item.id !== q.id) }
                                    : p
                                )
                              );
                              onNotify('info', 'Butir Soal Dihapus');
                            }}
                            aria-label="Hapus butir soal"
                            className="p-1.5 rounded-lg text-red-700 hover:bg-red-50 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-[#1B4332]/70">Pilih atau buat paket soal terlebih dahulu.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: REKAP SISWA (KKM 75) */}
        {activeTab === 'results' && (
          <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 no-print">
              <div>
                <h2 className="font-display text-xl font-bold">Rekap Hasil Peserta (KKM {settings.kkm})</h2>
                <p className="text-xs text-[#1B4332]/75">Total {results.length} riwayat pengerjaan tercatat.</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchResult}
                  onChange={(e) => setSearchResult(e.target.value)}
                  placeholder="Cari nama / kelas / paket..."
                  className="px-3 py-2 rounded-xl border border-[#1B4332]/20 text-xs w-48"
                />
                <button
                  type="button"
                  onClick={() => exportResultsToExcel(filteredResults)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-xs font-bold"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
                </button>
                <button
                  type="button"
                  onClick={() => exportResultsToCsv(filteredResults)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#1B4332]/15 text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <button
                  type="button"
                  onClick={() => exportResultsToWord(filteredResults)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#1B4332]/15 text-xs font-bold"
                >
                  <FileText className="w-3.5 h-3.5" /> Word
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1B4332] text-[#FDF6E3] text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5" /> Cetak / PDF
                </button>

                {session.role === 'superadmin' && results.length > 0 && (
                  confirmClearResults ? (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          onClearResults();
                          setConfirmClearResults(false);
                          onNotify('info', 'Semua Rekap Dihapus');
                        }}
                        className="px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold"
                      >
                        Konfirmasi Hapus Semua
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmClearResults(false)}
                        className="px-3 py-2 rounded-xl bg-gray-100 text-gray-700 text-xs font-semibold"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmClearResults(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Hapus Semua Data
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#1B4332]/15 text-[#1B4332]/75">
                    <th className="py-3 px-3">No</th>
                    <th className="py-3 px-3">Nama Siswa</th>
                    <th className="py-3 px-3">Kelas / Absen</th>
                    <th className="py-3 px-3">Paket</th>
                    <th className="py-3 px-3">Benar/Total</th>
                    <th className="py-3 px-3">Nilai</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Durasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B4332]/10 tabular-nums">
                  {filteredResults.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="py-8 text-center text-[#1B4332]/60">
                        Belum ada data hasil ujian siswa yang tercatat.
                      </td>
                    </tr>
                  ) : (
                    filteredResults.map((r, i) => (
                      <tr key={r.id} className="hover:bg-[#FDF6E3]/50">
                        <td className="py-3 px-3 font-mono">{i + 1}</td>
                        <td className="py-3 px-3 font-semibold">{r.studentName}</td>
                        <td className="py-3 px-3">
                          {r.className} · {r.absen}
                        </td>
                        <td className="py-3 px-3 text-xs">{r.packageName}</td>
                        <td className="py-3 px-3 font-mono">
                          {r.correctCount}/{r.totalQuestions}
                        </td>
                        <td className="py-3 px-3 font-mono font-bold text-base">{r.score}</td>
                        <td className="py-3 px-3 font-bold">
                          <span className={r.status === 'TUNTAS' ? 'text-emerald-700' : 'text-red-700'}>
                            {r.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-mono">{formatTimeMMSS(r.durationSeconds)}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: ANALISIS BUTIR */}
        {activeTab === 'analysis' && (
          <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold">Analisis Butir Soal & Daya Serap</h2>
                <p className="text-xs text-[#1B4332]/75">
                  Statistik kesukaran butir dihitung otomatis dari seluruh jawaban peserta pada paket terpilih.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={analysisPkg?.id || ''}
                  onChange={(e) => setAnalysisPkgId(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-[#1B4332]/20 text-xs font-semibold bg-[#FDF6E3]/50"
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.code} — {p.name}
                    </option>
                  ))}
                </select>
                {analysisPkg && (
                  <>
                    <button
                      type="button"
                      onClick={() => exportItemAnalysisToExcel(analysisPkg.code, analysisRows)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-xs font-bold"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
                    </button>
                    <button
                      type="button"
                      onClick={() => exportItemAnalysisToCsv(analysisPkg.code, analysisRows)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#1B4332]/15 text-xs font-bold"
                    >
                      <Download className="w-3.5 h-3.5" /> CSV
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#1B4332]/15 text-[#1B4332]/75">
                    <th className="py-3 px-3">No</th>
                    <th className="py-3 px-3">Topik & Tipe</th>
                    <th className="py-3 px-3">Ringkasan Pertanyaan</th>
                    <th className="py-3 px-3">Dijawab</th>
                    <th className="py-3 px-3">Benar</th>
                    <th className="py-3 px-3">Daya Serap</th>
                    <th className="py-3 px-3">Kesukaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B4332]/10 tabular-nums">
                  {analysisRows.map((row) => (
                    <tr key={row.questionId} className="hover:bg-[#FDF6E3]/50">
                      <td className="py-3 px-3 font-mono">{row.no}</td>
                      <td className="py-3 px-3">
                        <p className="font-semibold">{row.topic}</p>
                        <p className="text-xs text-[#1B4332]/65">
                          {row.type} · {row.cognitiveLevel}
                        </p>
                      </td>
                      <td className="py-3 px-3 max-w-md text-xs leading-relaxed">{row.questionPreview}</td>
                      <td className="py-3 px-3 font-mono">{row.totalAnswered}</td>
                      <td className="py-3 px-3 font-mono">{row.correctCount}</td>
                      <td className="py-3 px-3 font-mono font-bold">{row.absorptionRate}%</td>
                      <td className="py-3 px-3 font-bold">
                        <span
                          className={
                            row.difficulty === 'Mudah'
                              ? 'text-emerald-700'
                              : row.difficulty === 'Sedang'
                                ? 'text-amber-700'
                                : row.difficulty === 'Sukar'
                                  ? 'text-red-700'
                                  : 'text-gray-500'
                          }
                        >
                          {row.difficulty}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 6: AKUN GURU & WEBHOOK (SUPER ADMIN ONLY) */}
        {activeTab === 'accounts' && session.role === 'superadmin' && (
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-5">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#D97706]" />
                <h2 className="font-display text-xl font-bold">Kelola Akun Admin Guru</h2>
              </div>

              <form onSubmit={handleAddTeacher} className="space-y-3 bg-[#FDF6E3]/60 p-4 rounded-xl border border-[#1B4332]/10">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={tUsername}
                    onChange={(e) => setTUsername(e.target.value)}
                    placeholder="Username Guru"
                    className="px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                  />
                  <input
                    type="password"
                    required
                    value={tPassword}
                    onChange={(e) => setTPassword(e.target.value)}
                    placeholder="Kata Sandi"
                    className="px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                  />
                  <input
                    type="text"
                    required
                    value={tFullName}
                    onChange={(e) => setTFullName(e.target.value)}
                    placeholder="Nama Lengkap Guru"
                    className="px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                  />
                  <input
                    type="text"
                    value={tSchool}
                    onChange={(e) => setTSchool(e.target.value)}
                    placeholder="Sekolah / Mata Pelajaran"
                    className="px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  Tambah Akun Guru
                </button>
              </form>

              <div className="space-y-2">
                {teachers.length === 0 ? (
                  <p className="text-xs text-[#1B4332]/70">Belum ada akun guru tambahan yang tersimpan.</p>
                ) : (
                  teachers.map((t) => (
                    <div
                      key={t.id}
                      className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-[#1B4332]/15"
                    >
                      <div>
                        <p className="text-sm font-bold">{t.fullName}</p>
                        <p className="text-xs text-[#1B4332]/70">
                          Username: <span className="font-mono">{t.username}</span> · {t.school}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateTeachers(teachers.filter((item) => item.id !== t.id));
                          onNotify('info', 'Akun Guru Dihapus', t.fullName);
                        }}
                        aria-label={`Hapus akun ${t.fullName}`}
                        className="p-2 rounded-lg text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-4 h-fit">
              <h2 className="font-display text-xl font-bold">Integrasi Google Sheets Webhook</h2>
              <p className="text-xs text-[#1B4332]/75 leading-relaxed">
                Simpan URL Google Apps Script Web App (`https://script.google.com/...`) agar setiap hasil ujian siswa dikirim otomatis ke spreadsheet rekap Anda.
              </p>

              <div>
                <label htmlFor="webhook-url" className="block text-xs font-semibold mb-1.5">
                  URL Webhook Google Sheets (HTTPS)
                </label>
                <input
                  id="webhook-url"
                  type="url"
                  value={webhookDraft}
                  onChange={(e) => setWebhookDraft(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#1B4332]/20 text-sm font-mono"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleSaveWebhook}
                  className="px-4 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold"
                >
                  Simpan Webhook
                </button>
                <button
                  type="button"
                  disabled={testingWebhook}
                  onClick={handleTestWebhook}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold"
                >
                  <Send className="w-3.5 h-3.5" />
                  {testingWebhook ? 'Mengirim Uji...' : 'Uji Webhook'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
