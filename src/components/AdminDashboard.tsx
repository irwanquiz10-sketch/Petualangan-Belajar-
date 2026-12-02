import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  Clock,
  Cloud,
  CloudOff,
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  Home,
  Layers,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Printer,
  RefreshCw,
  Search,
  Send,
  Shield,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import {
  AdminSession,
  CognitiveLevel,
  ExamPackage,
  ExamSettings,
  InteractiveChapter,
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
import { DashboardOverview } from './DashboardOverview';
import { QuestionModal } from './QuestionModal';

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
  onUpdateResults: (next: StudentResult[]) => void;
  onClearResults: () => void;
  onUpdateTeachers: (next: TeacherAccount[]) => void;
  onUpdateWebhookUrl: (url: string) => void;
  onPreviewMaterial: (materialId: string) => void;
  onConnectCloudSync?: () => Promise<void>;
  onInteractiveSync?: () => Promise<void>;
  onForcePushCloud?: () => Promise<void>;
  onForcePullCloud?: () => Promise<void>;
  syncingCloud?: boolean;
  onLogout: () => void;
  onBackHome: () => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', title: string, message?: string) => void;
}

type DashboardTab = 'overview' | 'time' | 'materials' | 'packages' | 'results' | 'analysis' | 'accounts';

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
  onUpdateResults,
  onClearResults,
  onUpdateTeachers,
  onUpdateWebhookUrl,
  onPreviewMaterial,
  onConnectCloudSync,
  onInteractiveSync,
  onForcePushCloud,
  onForcePullCloud,
  syncingCloud = false,
  onLogout,
  onBackHome,
  onNotify,
}) => {
  const isSuperAdmin = session.role === 'superadmin';
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState('');
  const [now, setNow] = useState<Date>(() => new Date());

  // Tab 1: Time settings local draft
  const [durationDraft, setDurationDraft] = useState<number>(settings.durationMinutes);
  const [scheduleEnabledDraft, setScheduleEnabledDraft] = useState<boolean>(settings.scheduleEnabled);
  const [startDraft, setStartDraft] = useState<string>(settings.startTime);
  const [endDraft, setEndDraft] = useState<string>(settings.endTime);
  const [hardCutoffDraft, setHardCutoffDraft] = useState<boolean>(settings.hardCutoff);

  // Tab 2: Add / Edit Material state
  const [editingMatId, setEditingMatId] = useState<string | null>(null);
  const [matTitle, setMatTitle] = useState('');
  const [matCategory, setMatCategory] = useState<'Materi' | 'Kisi-Kisi'>('Materi');
  const [matDesc, setMatDesc] = useState('');
  const [matType, setMatType] = useState<'gdrive' | 'pdf' | 'image' | 'html'>('gdrive');
  const [matUrl, setMatUrl] = useState('');
  const [matHtml, setMatHtml] = useState('');
  const [matChapters, setMatChapters] = useState<InteractiveChapter[]>([]);
  const [matChapterTitle, setMatChapterTitle] = useState('');
  const [matChapterSummary, setMatChapterSummary] = useState('');
  const [matChapterPoints, setMatChapterPoints] = useState('');
  const [confirmDeleteMatId, setConfirmDeleteMatId] = useState<string | null>(null);

  // Tab 3: Packages & Questions state
  const [selectedPkgId, setSelectedPkgId] = useState<string>(packages[0]?.id || '');
  const [newPkgName, setNewPkgName] = useState('');
  const [newPkgCode, setNewPkgCode] = useState('');
  const [confirmDeletePkgId, setConfirmDeletePkgId] = useState<string | null>(null);
  const [showManualForm, setShowManualForm] = useState(false);
  const [qType, setQType] = useState<QuestionType>('PG');
  const [qLevel, setQLevel] = useState<CognitiveLevel>('C4');
  const [qTopic, setQTopic] = useState('');
  const [qStimulus, setQStimulus] = useState('');
  const [qText, setQText] = useState('');
  const [qOpts, setQOpts] = useState(['', '', '', '', '']);
  const [qCorrectStr, setQCorrectStr] = useState('A');
  const [qExplain, setQExplain] = useState('');
  const [qSearch, setQSearch] = useState('');
  const [qTypeFilter, setQTypeFilter] = useState<'ALL' | 'PG' | 'PG_ANALITIS' | 'PGK' | 'BS'>('ALL');
  const [qDisplayMode, setQDisplayMode] = useState<'full' | 'compact'>('full');
  const [previewQuestionIdx, setPreviewQuestionIdx] = useState<number | null>(null);

  // Tab 4: Results state
  const [searchResult, setSearchResult] = useState('');
  const [confirmClearResults, setConfirmClearResults] = useState(false);
  const [selectedResultIds, setSelectedResultIds] = useState<string[]>([]);
  const [confirmDeleteSelected, setConfirmDeleteSelected] = useState(false);
  const [confirmDeleteResultId, setConfirmDeleteResultId] = useState<string | null>(null);
  const [editingResultId, setEditingResultId] = useState<string | null>(null);
  const [editResName, setEditResName] = useState('');
  const [editResClass, setEditResClass] = useState('');
  const [editResAbsen, setEditResAbsen] = useState('');
  const [editResPkgId, setEditResPkgId] = useState('');
  const [editResCorrect, setEditResCorrect] = useState(0);
  const [editResTotal, setEditResTotal] = useState(5);
  const [editResScore, setEditResScore] = useState(0);
  const [editResDurationSec, setEditResDurationSec] = useState(0);

  // Tab 5: Analysis state
  const [analysisPkgId, setAnalysisPkgId] = useState<string>(packages[0]?.id || '');

  // Tab 6: Accounts & Webhook
  const [tUsername, setTUsername] = useState('');
  const [tFullName, setTFullName] = useState('');
  const [tSchool, setTSchool] = useState('');
  const [tEmail, setTEmail] = useState('');
  const [tPassword, setTPassword] = useState('');
  const [webhookDraft, setWebhookDraft] = useState(webhookUrl);
  const [testingWebhook, setTestingWebhook] = useState(false);

  useEffect(() => {
    setDurationDraft(settings.durationMinutes);
    setScheduleEnabledDraft(settings.scheduleEnabled);
    setStartDraft(settings.startTime);
    setEndDraft(settings.endTime);
    setHardCutoffDraft(settings.hardCutoff);
  }, [settings]);

  useEffect(() => {
    setWebhookDraft(webhookUrl);
  }, [webhookUrl]);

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
    if (file.size > 450 * 1024) {
      onNotify(
        'error',
        'Ukuran Berkas Terlalu Besar',
        'Untuk sinkronisasi cloud, maksimal file PDF/gambar langsung adalah 450 KB. Gunakan tautan Google Drive untuk file besar.'
      );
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

  const resetMaterialForm = () => {
    setEditingMatId(null);
    setMatTitle('');
    setMatCategory('Materi');
    setMatDesc('');
    setMatType('gdrive');
    setMatUrl('');
    setMatHtml('');
    setMatChapters([]);
    setMatChapterTitle('');
    setMatChapterSummary('');
    setMatChapterPoints('');
  };

  const handleStartEditMaterial = (mat: StudyMaterial) => {
    setEditingMatId(mat.id);
    setMatTitle(mat.title);
    setMatCategory(mat.category);
    setMatDesc(mat.description);
    setMatType(mat.documentType);
    setMatUrl(mat.documentUrl || '');
    setMatHtml(mat.htmlContent || '');
    setMatChapters(mat.chapters.map((c) => ({ ...c, keyPoints: [...c.keyPoints] })));
    setMatChapterTitle('');
    setMatChapterSummary('');
    setMatChapterPoints('');
    setConfirmDeleteMatId(null);
  };

  const escapeHtmlInline = (value: string): string =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const handleConvertMaterialToKisiKisi = (mat: StudyMaterial) => {
    const cleanBaseTitle = mat.title.replace(/^Kisi-Kisi\s*[:·-]\s*/i, '').trim();
    const convertedChapters: InteractiveChapter[] =
      mat.chapters.length > 0
        ? mat.chapters.map((ch, idx) => ({
            id: `kk-${Date.now()}-${idx}`,
            title: ch.title.startsWith('Kisi-Kisi') ? ch.title : `Kisi-Kisi · ${ch.title}`,
            summary: `Indikator HOTS (C5–C6): Mengevaluasi dan menganalisis konsep pada ${ch.title} — ${ch.summary}`,
            keyPoints:
              ch.keyPoints.length > 0
                ? ch.keyPoints.map((kp, i) =>
                    kp.startsWith('Indikator') || kp.startsWith('Pemetaan')
                      ? kp
                      : `Indikator ${i + 1} (C5–C6): ${kp}`
                  )
                : [`Indikator Utama (C5–C6): Menguji pemahaman mendalam atas ${ch.title}.`],
          }))
        : [
            {
              id: `kk-${Date.now()}-0`,
              title: `Kisi-Kisi Utama · ${cleanBaseTitle}`,
              summary: `Pemetaan indikator soal HOTS (C5–C6) berbasis materi: ${mat.description}`,
              keyPoints: [`Indikator Evaluasi (C5–C6): Analisis studi kasus dari ${cleanBaseTitle}.`],
            },
          ];

    const tableRows = convertedChapters
      .map(
        (ch, idx) => `<tr>
      <td><strong>Bagian ${idx + 1}</strong></td>
      <td>${escapeHtmlInline(ch.title.replace(/^Kisi-Kisi\s*·\s*/i, ''))}</td>
      <td>${escapeHtmlInline(ch.summary)}</td>
      <td>C5–C6 (HOTS)</td>
    </tr>`
      )
      .join('\n');

    const generatedHtml = `<h3>Matriks Kisi-Kisi Ujian: ${escapeHtmlInline(cleanBaseTitle)}</h3>
<p>Kisi-kisi ini diturunkan langsung dari materi <strong>${escapeHtmlInline(mat.title)}</strong> untuk memetakan indikator soal PG, PG Kompleks, Benar/Salah, dan PG Analitis.</p>
<table>
  <thead>
    <tr>
      <th>No</th>
      <th>Materi Pokok</th>
      <th>Indikator Soal HOTS</th>
      <th>Level Kognitif</th>
    </tr>
  </thead>
  <tbody>
    ${tableRows}
  </tbody>
</table>`;

    const createdKisi: StudyMaterial = {
      id: `mat-kk-${Date.now()}`,
      title: `Kisi-Kisi: ${cleanBaseTitle}`,
      category: 'Kisi-Kisi',
      description: `Kisi-kisi indikator HOTS (C5–C6) yang diturunkan dari materi "${mat.title}".`,
      documentType: 'html',
      htmlContent: generatedHtml,
      chapters: convertedChapters,
      createdAt: new Date().toISOString(),
    };

    onUpdateMaterials([createdKisi, ...materials]);
    handleStartEditMaterial(createdKisi);
    onNotify(
      'success',
      'Kisi-Kisi Dibuat dari Materi',
      `${createdKisi.title} siap disesuaikan pada formulir di sebelah kiri.`
    );
  };

  const handleAppendDraftChapter = () => {
    if (!matChapterTitle.trim() || !matChapterSummary.trim()) {
      onNotify('warning', 'Bab Belum Lengkap', 'Isi judul bab dan ringkasan terlebih dahulu.');
      return;
    }
    const points = matChapterPoints
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    setMatChapters((prev) => [
      ...prev,
      {
        id: `ch-${Date.now()}-${prev.length}`,
        title: matChapterTitle.trim(),
        summary: matChapterSummary.trim(),
        keyPoints: points,
      },
    ]);
    setMatChapterTitle('');
    setMatChapterSummary('');
    setMatChapterPoints('');
  };

  const handleSaveMaterial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim()) {
      onNotify('warning', 'Judul Wajib Diisi', 'Masukkan judul materi atau kisi-kisi.');
      return;
    }
    if ((matType === 'gdrive' || matType === 'pdf' || matType === 'image') && !sanitizeUrl(matUrl)) {
      onNotify('error', 'Tautan / Berkas Tidak Valid', 'Masukkan URL http/https, jalur /assets/, atau unggah file.');
      return;
    }

    const finalChapters = [...matChapters];
    if (matChapterTitle.trim() && matChapterSummary.trim()) {
      finalChapters.push({
        id: `ch-${Date.now()}`,
        title: matChapterTitle.trim(),
        summary: matChapterSummary.trim(),
        keyPoints: matChapterPoints
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      });
    }

    if (editingMatId) {
      const updated = materials.map((m) =>
        m.id === editingMatId
          ? {
              ...m,
              title: matTitle.trim(),
              category: matCategory,
              description: matDesc.trim() || 'Materi pembelajaran resmi NusaQuest TKA.',
              documentType: matType,
              documentUrl: matType !== 'html' ? matUrl.trim() : undefined,
              htmlContent: matType === 'html' ? matHtml.trim() : undefined,
              chapters: finalChapters,
            }
          : m
      );
      onUpdateMaterials(updated);
      onNotify('success', 'Perubahan Materi Disimpan', matTitle.trim());
      resetMaterialForm();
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
      chapters: finalChapters,
      createdAt: new Date().toISOString(),
    };

    onUpdateMaterials([newMat, ...materials]);
    resetMaterialForm();
    onNotify('success', 'Materi Ditambahkan', newMat.title);
  };

  const handleImportQuestions = async (
    e: React.ChangeEvent<HTMLInputElement>,
    targetPackageId?: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseImportedQuestionsFile(file);
      if (parsed.length === 0) {
        onNotify('warning', 'File Kosong', 'Tidak ditemukan soal valid pada berkas tersebut.');
        return;
      }
      const pkgId = targetPackageId || selectedPkgId;
      const targetPkg = packages.find((p) => p.id === pkgId);
      if (targetPkg) {
        const updated = packages.map((p) =>
          p.id === targetPkg.id ? { ...p, questions: [...p.questions, ...parsed] } : p
        );
        onUpdatePackages(updated);
        setSelectedPkgId(targetPkg.id);
        onNotify(
          'success',
          'Impor Soal Berhasil',
          `${parsed.length} soal ditambahkan ke ${targetPkg.code}.`
        );
      } else {
        const baseName = file.name.replace(/\.[^.]+$/, '') || 'Paket Impor';
        const created: ExamPackage = {
          id: `pkg-${Date.now()}`,
          code: `IMP-${packages.length + 1}`,
          name: baseName,
          description: `Diimpor dari berkas ${file.name} (${parsed.length} butir soal).`,
          active: true,
          questions: parsed,
        };
        onUpdatePackages([...packages, created]);
        setSelectedPkgId(created.id);
        onNotify(
          'success',
          'Paket Baru Diimpor',
          `${created.name} berhasil dibuat dengan ${parsed.length} soal.`
        );
      }
    } catch {
      onNotify('error', 'Gagal Membaca Berkas', 'Pastikan format Excel/CSV/JSON sesuai template.');
    } finally {
      e.target.value = '';
    }
  };

  const handleImportAsNewPackage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = await parseImportedQuestionsFile(file);
      if (parsed.length === 0) {
        onNotify('warning', 'File Kosong', 'Tidak ditemukan soal valid pada berkas tersebut.');
        return;
      }
      const baseName = file.name.replace(/\.[^.]+$/, '') || `Paket Impor ${packages.length + 1}`;
      const created: ExamPackage = {
        id: `pkg-${Date.now()}`,
        code: `PKT-${packages.length + 1}`,
        name: baseName,
        description: `Diimpor dari ${file.name} (${parsed.length} butir soal).`,
        active: true,
        questions: parsed,
      };
      onUpdatePackages([...packages, created]);
      setSelectedPkgId(created.id);
      onNotify(
        'success',
        'Paket Baru Diimpor',
        `${parsed.length} soal dimuat ke ${created.code}.`
      );
    } catch {
      onNotify('error', 'Gagal Membaca Berkas', 'Pastikan format Excel/CSV/JSON sesuai template.');
    } finally {
      e.target.value = '';
    }
  };

  const handleDeletePackage = (pkgId: string) => {
    if (!isSuperAdmin) {
      onNotify('warning', 'Akses Dibatasi', 'Hanya Super Admin yang dapat menghapus paket soal.');
      return;
    }
    const target = packages.find((p) => p.id === pkgId);
    const remaining = packages.filter((p) => p.id !== pkgId);
    onUpdatePackages(remaining);
    setConfirmDeletePkgId(null);
    if (selectedPkgId === pkgId) {
      setSelectedPkgId(remaining[0]?.id || '');
    }
    if (analysisPkgId === pkgId) {
      setAnalysisPkgId(remaining[0]?.id || '');
    }
    setPreviewQuestionIdx(null);
    if (target) {
      onNotify('info', 'Paket Soal Dihapus', `${target.code} — ${target.name}`);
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
    const cleanEmail = tEmail.trim().toLowerCase();
    const created: TeacherAccount = {
      id: `tch-${Date.now()}`,
      username: tUsername.trim(),
      fullName: tFullName.trim(),
      school: tSchool.trim() || 'Sekolah Mitra',
      ...(cleanEmail ? { email: cleanEmail } : {}),
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    onUpdateTeachers([...teachers, created]);
    setTUsername('');
    setTFullName('');
    setTSchool('');
    setTEmail('');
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
      r.packageName.toLowerCase().includes(searchResult.toLowerCase()) ||
      r.absen.toLowerCase().includes(searchResult.toLowerCase())
  );

  const exportTargetResults =
    selectedResultIds.length > 0
      ? filteredResults.filter((r) => selectedResultIds.includes(r.id))
      : filteredResults;

  const allFilteredSelected =
    filteredResults.length > 0 && filteredResults.every((r) => selectedResultIds.includes(r.id));

  const toggleSelectAllResults = () => {
    if (allFilteredSelected) {
      setSelectedResultIds([]);
    } else {
      setSelectedResultIds(filteredResults.map((r) => r.id));
    }
  };

  const toggleSelectResult = (id: string) => {
    setSelectedResultIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenEditResult = (res: StudentResult) => {
    setEditingResultId(res.id);
    setEditResName(res.studentName);
    setEditResClass(res.className);
    setEditResAbsen(res.absen);
    setEditResPkgId(res.packageId);
    setEditResCorrect(res.correctCount);
    setEditResTotal(res.totalQuestions);
    setEditResScore(res.score);
    setEditResDurationSec(res.durationSeconds);
  };

  const handleSaveEditedResult = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingResultId) return;
    if (!editResName.trim() || !editResClass.trim() || !editResAbsen.trim()) {
      onNotify('warning', 'Data Belum Lengkap', 'Nama siswa, kelas, dan nomor absen wajib diisi.');
      return;
    }

    const safeTotal = Math.max(1, Number(editResTotal) || 1);
    const safeCorrect = Math.max(0, Math.min(safeTotal, Number(editResCorrect) || 0));
    const safeScore = Math.max(0, Math.min(100, Number(editResScore) || 0));
    const safeDuration = Math.max(0, Number(editResDurationSec) || 0);
    const chosenPkg = packages.find((p) => p.id === editResPkgId);

    const updated = results.map((r) =>
      r.id === editingResultId
        ? {
            ...r,
            studentName: editResName.trim(),
            className: editResClass.trim(),
            absen: editResAbsen.trim(),
            packageId: chosenPkg ? chosenPkg.id : r.packageId,
            packageName: chosenPkg ? chosenPkg.name : r.packageName,
            correctCount: safeCorrect,
            totalQuestions: safeTotal,
            wrongCount: Math.max(0, safeTotal - safeCorrect),
            score: safeScore,
            status: (safeScore >= settings.kkm ? 'TUNTAS' : 'REMEDIAL') as StudentResult['status'],
            durationSeconds: safeDuration,
          }
        : r
    );

    onUpdateResults(updated);
    setEditingResultId(null);
    onNotify('success', 'Data Rekap Diperbarui', editResName.trim());
  };

  const selectedPkg = packages.find((p) => p.id === selectedPkgId) || packages[0];
  const analysisPkg = packages.find((p) => p.id === analysisPkgId) || packages[0];
  const analysisRows = useMemo(
    () => (analysisPkg ? computeItemAnalysis(analysisPkg, results) : []),
    [analysisPkg, results]
  );

  const globalSearchMatches = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return null;
    return {
      packages: packages
        .filter((p) => p.name.toLowerCase().includes(q) || p.code.toLowerCase().includes(q))
        .slice(0, 4),
      materials: materials
        .filter((m) => m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q))
        .slice(0, 4),
      results: results
        .filter(
          (r) =>
            r.studentName.toLowerCase().includes(q) ||
            r.className.toLowerCase().includes(q) ||
            r.packageName.toLowerCase().includes(q)
        )
        .slice(0, 4),
    };
  }, [globalSearch, materials, packages, results]);

  const tabs: { id: DashboardTab; label: string; icon: React.ReactNode; superOnly?: boolean }[] = [
    { id: 'overview', label: 'Ringkasan', icon: <LayoutDashboard className="w-4 h-4" /> },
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

  const handleTogglePackageActiveFromOverview = (pkgId: string, nextActive: boolean) => {
    const target = packages.find((p) => p.id === pkgId);
    onUpdatePackages(packages.map((p) => (p.id === pkgId ? { ...p, active: nextActive } : p)));
    if (target) {
      onNotify(
        'info',
        nextActive ? 'Paket Diaktifkan' : 'Paket Dinonaktifkan',
        `${target.code} ${nextActive ? 'sekarang boleh digunakan siswa.' : 'disembunyikan dari siswa.'}`
      );
    }
  };

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between p-4 bg-white">
      <div className="space-y-6">
        {/* Brand Lockup */}
        <div className="flex items-center justify-between gap-2 px-2 pt-1">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2563EB] text-white flex items-center justify-center font-display font-bold text-sm shadow-xs">
              NQ
            </div>
            <span className="font-display text-lg font-bold text-slate-900 whitespace-nowrap">
              NusaQuest
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            aria-label="Tutup navigasi"
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label="Menu utama dashboard">
          {tabs
            .filter((t) => !t.superOnly || session.role === 'superadmin')
            .map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(t.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className={active ? 'text-[#2563EB]' : 'text-slate-400'}>{t.icon}</span>
                  <span>{t.label}</span>
                </button>
              );
            })}

          <div className="pt-3 mt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onBackHome}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 text-slate-400" />
              <span>Halaman Utama</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Bottom Cloud Sync Card matching reference blue card */}
      <div className="bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white rounded-2xl p-4 space-y-3 mt-6">
        <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center">
          {syncingCloud ? (
            <RefreshCw className="w-4 h-4 animate-spin text-white" />
          ) : session.isCloudSynced ? (
            <Cloud className="w-4 h-4 text-white" />
          ) : (
            <CloudOff className="w-4 h-4 text-amber-200" />
          )}
        </div>
        <div>
          <p className="font-display text-sm font-bold leading-snug">
            {session.isCloudSynced ? 'Database Cloud Aktif' : 'Mode Lokal Saja'}
          </p>
          <p className="text-[11px] text-blue-100 leading-relaxed mt-1">
            {session.isCloudSynced
              ? 'Klik untuk menyinkronkan data terbaru antara versi draf & deploy.'
              : 'Hubungkan Google Admin agar data tersinkron ke versi deploy.'}
          </p>
        </div>
        <button
          type="button"
          disabled={syncingCloud}
          onClick={() =>
            void (session.isCloudSynced
              ? onInteractiveSync
                ? onInteractiveSync()
                : onForcePullCloud?.()
              : onConnectCloudSync?.())
          }
          className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-blue-50 text-[#1D4ED8] text-xs font-bold transition-colors disabled:opacity-80"
        >
          {syncingCloud ? (
            <>
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Menyinkronkan...</span>
            </>
          ) : session.isCloudSynced ? (
            <span>Sinkronkan Sekarang →</span>
          ) : (
            <span>Hubungkan Cloud →</span>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F7FE] text-slate-900 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200/80 bg-white sticky top-0 h-screen overflow-y-auto no-print">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex no-print">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 w-68 max-w-[82vw] h-full bg-white border-r border-slate-200 overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Right Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 no-print">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            {/* Left: Mobile Trigger + Live Global Search */}
            <div className="flex items-center gap-3 flex-1 max-w-md relative">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                aria-label="Buka menu dashboard"
                className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 shrink-0"
              >
                <Menu className="w-5 h-5" />
              </button>

              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={globalSearch}
                  onChange={(e) => setGlobalSearch(e.target.value)}
                  placeholder="Cari paket soal, materi, atau nama siswa..."
                  className="w-full pl-10 pr-8 py-2 rounded-xl bg-[#F4F7FE] border border-slate-200/70 text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:bg-white transition-colors"
                />
                {globalSearch && (
                  <button
                    type="button"
                    onClick={() => setGlobalSearch('')}
                    aria-label="Bersihkan pencarian"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Search Quick-Jump Popover */}
                {globalSearchMatches && (
                  <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200 shadow-lg p-3 z-50 space-y-2 max-h-80 overflow-y-auto">
                    {globalSearchMatches.packages.length === 0 &&
                    globalSearchMatches.materials.length === 0 &&
                    globalSearchMatches.results.length === 0 ? (
                      <p className="text-xs text-slate-400 py-3 text-center">
                        Tidak ada hasil untuk &ldquo;{globalSearch}&rdquo;
                      </p>
                    ) : (
                      <>
                        {globalSearchMatches.packages.map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              setSelectedPkgId(p.id);
                              setActiveTab('packages');
                              setGlobalSearch('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EFF6FF] flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-slate-800 truncate">
                              {p.code} · {p.name}
                            </span>
                            <span className="text-[11px] text-[#2563EB] shrink-0">Paket Soal</span>
                          </button>
                        ))}
                        {globalSearchMatches.materials.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => {
                              setActiveTab('materials');
                              setGlobalSearch('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EFF6FF] flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-slate-800 truncate">{m.title}</span>
                            <span className="text-[11px] text-amber-600 shrink-0">{m.category}</span>
                          </button>
                        ))}
                        {globalSearchMatches.results.map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => {
                              setSearchResult(r.studentName);
                              setActiveTab('results');
                              setGlobalSearch('');
                            }}
                            className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#EFF6FF] flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="font-semibold text-slate-800 truncate">
                              {r.studentName} ({r.className})
                            </span>
                            <span className="text-[11px] font-mono text-emerald-600 shrink-0">
                              Nilai {r.score}
                            </span>
                          </button>
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right: Cloud Sync Button + User Profile + Logout */}
            <div className="flex items-center gap-2.5 shrink-0">
              {session.isCloudSynced ? (
                <>
                  <button
                    type="button"
                    disabled={syncingCloud}
                    onClick={() => void (onInteractiveSync ? onInteractiveSync() : onForcePullCloud?.())}
                    title="Klik untuk menyinkronkan database antara draf dan deploy sekarang"
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap disabled:cursor-wait ${
                      syncingCloud
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    {syncingCloud ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-amber-600" />
                        <span className="animate-pulse">Menyinkronkan...</span>
                      </>
                    ) : (
                      <>
                        <Cloud className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Sinkron Cloud Aktif</span>
                      </>
                    )}
                  </button>
                  {isSuperAdmin && onForcePushCloud && (
                    <button
                      type="button"
                      disabled={syncingCloud}
                      onClick={() => void onForcePushCloud()}
                      title="Unggah data lokal draf ke cloud agar sama dengan deploy"
                      className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#EFF6FF] hover:bg-blue-100 text-[#2563EB] border border-blue-200 transition-colors whitespace-nowrap disabled:opacity-60"
                    >
                      <Upload className={`w-3.5 h-3.5 ${syncingCloud ? 'animate-bounce' : ''}`} />
                      <span>Upload Lokal</span>
                    </button>
                  )}
                </>
              ) : (
                onConnectCloudSync && (
                  <button
                    type="button"
                    onClick={() => void onConnectCloudSync()}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-300 transition-colors whitespace-nowrap"
                  >
                    <CloudOff className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Hubungkan Cloud</span>
                  </button>
                )
              )}

              <div className="hidden sm:flex items-center gap-2.5 pl-2 border-l border-slate-200">
                <div className="w-8 h-8 rounded-full bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {session.fullName.slice(0, 2).toUpperCase()}
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-900 max-w-[130px] truncate">
                    {session.fullName}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {session.role === 'superadmin' ? 'Super Admin' : 'Admin Guru'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                title="Keluar dari dashboard"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white transition-colors whitespace-nowrap"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>

          {syncingCloud && (
            <div className="bg-[#EFF6FF] border-t border-blue-200/80 px-4 sm:px-6 lg:px-8 py-1.5 flex items-center gap-2 text-xs font-semibold text-[#1D4ED8]">
              <RefreshCw className="w-3.5 h-3.5 animate-spin shrink-0" />
              <span>Sedang menyinkronkan data dengan database Cloud (Draf &amp; Deploy)...</span>
            </div>
          )}
        </header>

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-6 max-w-[1440px] w-full mx-auto">
          {!session.isCloudSynced && onConnectCloudSync && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 no-print">
              <p className="text-xs sm:text-sm text-amber-950">
                <strong>Mode Lokal Saja:</strong> Perubahan yang dibuat saat ini belum otomatis terkirim ke versi deploy/perangkat lain. Hubungkan akun Google Admin untuk mengaktifkan sinkronisasi cloud.
              </p>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => void onConnectCloudSync()}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-bold"
                >
                  <Cloud className="w-4 h-4" />
                  Hubungkan Google Cloud
                </button>
                <a
                  href={typeof window !== 'undefined' ? window.location.href : '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-amber-300 text-slate-800 hover:bg-amber-100 text-xs font-bold"
                >
                  Buka di Tab Baru
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {!isSuperAdmin && (
            <div className="bg-[#EFF6FF] border border-blue-200/80 rounded-2xl px-4 py-3 text-xs sm:text-sm text-slate-700 no-print">
              <strong>Hak Akses Admin Guru:</strong> Anda dapat <strong>menambah soal</strong> dan{' '}
              <strong>menentukan paket soal yang boleh digunakan</strong> siswa. Penghapusan soal, paket, materi, serta data hasil hanya dimiliki oleh <strong>Super Admin</strong>.
            </div>
          )}

          {/* TAB 0: RINGKASAN OVERVIEW */}
          {activeTab === 'overview' && (
            <DashboardOverview
              session={session}
              settings={settings}
              packages={packages}
              materials={materials}
              results={results}
              teachers={teachers}
              now={now}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onSelectPackage={(pkgId) => setSelectedPkgId(pkgId)}
              onTogglePackageActive={handleTogglePackageActiveFromOverview}
              onPreviewMaterial={onPreviewMaterial}
            />
          )}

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
              onSubmit={handleSaveMaterial}
              className="lg:col-span-2 bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-4 h-fit"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold">
                  {editingMatId ? 'Edit Materi / Kisi-Kisi' : 'Tambah Materi / Kisi-Kisi'}
                </h2>
                {editingMatId && (
                  <button
                    type="button"
                    onClick={resetMaterialForm}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#FDF6E3] text-[#1B4332] border border-[#1B4332]/15 hover:bg-[#E9F5DB]"
                  >
                    <X className="w-3.5 h-3.5" />
                    Batal
                  </button>
                )}
              </div>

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
                      Pilih File Lokal (Maks 450 KB)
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

              {/* Daftar Bab Sajian Interaktif yang sudah ada / sedang diedit */}
              <div className="pt-3 border-t border-[#1B4332]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#2D6A4F]">
                    Bab Sajian Interaktif ({matChapters.length})
                  </p>
                </div>

                {matChapters.length > 0 && (
                  <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                    {matChapters.map((ch, idx) => (
                      <div
                        key={ch.id}
                        className="p-3 rounded-xl bg-[#FDF6E3]/70 border border-[#1B4332]/15 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-bold text-[#D97706]">Bab #{idx + 1}</span>
                          {isSuperAdmin && (
                            <button
                              type="button"
                              onClick={() =>
                                setMatChapters((prev) => prev.filter((item) => item.id !== ch.id))
                              }
                              aria-label={`Hapus bab ${ch.title}`}
                              className="p-1 rounded text-red-700 hover:bg-red-100"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                        <input
                          type="text"
                          value={ch.title}
                          onChange={(e) =>
                            setMatChapters((prev) =>
                              prev.map((item) =>
                                item.id === ch.id ? { ...item, title: e.target.value } : item
                              )
                            )
                          }
                          placeholder="Judul Bab"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs font-semibold"
                        />
                        <textarea
                          rows={2}
                          value={ch.summary}
                          onChange={(e) =>
                            setMatChapters((prev) =>
                              prev.map((item) =>
                                item.id === ch.id ? { ...item, summary: e.target.value } : item
                              )
                            )
                          }
                          placeholder="Ringkasan bab"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                        />
                        <textarea
                          rows={2}
                          value={ch.keyPoints.join('\n')}
                          onChange={(e) =>
                            setMatChapters((prev) =>
                              prev.map((item) =>
                                item.id === ch.id
                                  ? {
                                      ...item,
                                      keyPoints: e.target.value.split('\n').filter((line) => line.trim().length > 0),
                                    }
                                  : item
                              )
                            )
                          }
                          placeholder="Poin penting (satu poin per baris)"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-2 bg-[#E9F5DB]/40 p-3 rounded-xl border border-[#1B4332]/10">
                  <p className="text-[11px] font-bold text-[#1B4332]">+ Tambah Bab Baru (Opsional)</p>
                  <input
                    type="text"
                    value={matChapterTitle}
                    onChange={(e) => setMatChapterTitle(e.target.value)}
                    placeholder="Judul Bab (mis. Bab 1: Konsep Dasar)"
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={matChapterSummary}
                    onChange={(e) => setMatChapterSummary(e.target.value)}
                    placeholder="Ringkasan materi untuk tampilan akordeon..."
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={matChapterPoints}
                    onChange={(e) => setMatChapterPoints(e.target.value)}
                    placeholder="Poin penting (opsional, pisahkan dengan baris baru)..."
                    className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAppendDraftChapter}
                    className="px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs font-semibold text-[#1B4332] hover:bg-[#E9F5DB]"
                  >
                    + Sisipkan ke Daftar Bab
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-sm font-bold transition-colors"
                >
                  {editingMatId ? <CheckCircle2 className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  {editingMatId ? 'Simpan Perubahan' : 'Simpan Materi'}
                </button>
                {editingMatId && (
                  <button
                    type="button"
                    onClick={resetMaterialForm}
                    className="px-4 py-2.5 rounded-xl bg-white border border-[#1B4332]/20 text-sm font-semibold text-[#1B4332] hover:bg-[#FDF6E3]"
                  >
                    Batal
                  </button>
                )}
              </div>
            </form>

            <div className="lg:col-span-3 space-y-3">
              <h2 className="font-display text-xl font-bold">Daftar Materi & Kisi-Kisi ({materials.length})</h2>
              {materials.map((mat) => {
                const isEditing = editingMatId === mat.id;
                return (
                  <div
                    key={mat.id}
                    className={`rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                      isEditing
                        ? 'bg-[#FFFBEB] border-[#F59E0B]'
                        : 'bg-white border-[#1B4332]/15'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#D97706]">
                        {mat.category} · Tipe {mat.documentType.toUpperCase()} · {mat.chapters.length} Bab
                        {isEditing ? ' · Sedang Diedit' : ''}
                      </p>
                      <h3 className="font-display text-lg font-bold truncate">{mat.title}</h3>
                      <p className="text-xs text-[#1B4332]/75 line-clamp-2 mt-1">{mat.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {mat.category === 'Materi' && (
                        <button
                          type="button"
                          onClick={() => handleConvertMaterialToKisiKisi(mat)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3]"
                        >
                          <Layers className="w-3.5 h-3.5" />
                          Jadikan Kisi-Kisi
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleStartEditMaterial(mat)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F]"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => onPreviewMaterial(mat.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332]"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Pratinjau
                      </button>

                      {isSuperAdmin &&
                        (confirmDeleteMatId === mat.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                onUpdateMaterials(materials.filter((m) => m.id !== mat.id));
                                if (editingMatId === mat.id) resetMaterialForm();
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
                        ))}
                    </div>
                  </div>
                );
              })}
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
                <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold">Daftar Paket Soal</h3>
                    <span className="text-xs font-semibold text-emerald-700">
                      {packages.filter((p) => p.active).length}/{packages.length} Boleh Digunakan
                    </span>
                  </div>

                  {/* Quick Package Toolbar: Template & Impor Paket Baru */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={downloadExcelTemplate}
                      className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332] text-xs font-bold transition-colors"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" />
                      Template Excel
                    </button>
                    <label className="inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5 shrink-0" />
                      Impor Paket
                      <input
                        type="file"
                        accept=".xlsx,.xls,.csv,.json"
                        onChange={handleImportAsNewPackage}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {packages.length === 0 ? (
                    <div className="p-4 rounded-xl bg-[#FDF6E3]/70 border border-[#1B4332]/10 text-xs text-[#1B4332]/75 text-center">
                      Belum ada paket soal. Buat paket baru di bawah atau impor file Excel/CSV/JSON.
                    </div>
                  ) : (
                    <div className="space-y-2.5 max-h-[620px] overflow-y-auto pr-1">
                      {packages.map((pkg) => {
                        const isSel = pkg.id === selectedPkg?.id;
                        return (
                          <div
                            key={pkg.id}
                            className={`p-3.5 rounded-xl border transition-all cursor-pointer space-y-2 ${
                              isSel
                                ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                                : 'bg-[#FDF6E3]/50 text-[#1B4332] border-[#1B4332]/15 hover:bg-[#E9F5DB]/50'
                            }`}
                            onClick={() => {
                              setSelectedPkgId(pkg.id);
                              setPreviewQuestionIdx(null);
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold">{pkg.code}</span>
                              <button
                                type="button"
                                title="Klik untuk menentukan apakah paket ini boleh digunakan siswa"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const nextActive = !pkg.active;
                                  onUpdatePackages(
                                    packages.map((p) =>
                                      p.id === pkg.id ? { ...p, active: nextActive } : p
                                    )
                                  );
                                  onNotify(
                                    'info',
                                    nextActive ? 'Paket Diaktifkan' : 'Paket Dinonaktifkan',
                                    `${pkg.code} ${nextActive ? 'sekarang boleh digunakan siswa.' : 'disembunyikan dari siswa.'}`
                                  );
                                }}
                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                                  pkg.active
                                    ? 'bg-emerald-500 hover:bg-emerald-600 text-white'
                                    : 'bg-gray-300 hover:bg-gray-400 text-gray-800'
                                }`}
                              >
                                {pkg.active ? '✓ Boleh Digunakan' : 'Nonaktif'}
                              </button>
                            </div>

                            <div>
                              <p className="font-semibold text-sm">{pkg.name}</p>
                              <p className={`text-xs mt-0.5 ${isSel ? 'text-[#FDE68A]' : 'text-[#1B4332]/70'}`}>
                                {pkg.questions.length} Butir Soal
                              </p>
                              <p className={`text-[11px] mt-0.5 ${isSel ? 'text-[#FDF6E3]/80' : 'text-[#1B4332]/60'}`}>
                                {pkg.questions.filter((q) => q.type === 'PG' && !q.isAnalyticalEssay).length} PG ·{' '}
                                {pkg.questions.filter((q) => q.isAnalyticalEssay).length} PG Analitis ·{' '}
                                {pkg.questions.filter((q) => q.type === 'PGK').length} PGK ·{' '}
                                {pkg.questions.filter((q) => q.type === 'BS').length} BS
                              </p>
                            </div>

                            {/* Action Row Directly on Package Card: Ekspor, Impor, Hapus */}
                            <div
                              className={`flex flex-wrap items-center gap-1.5 pt-2 border-t ${
                                isSel ? 'border-white/15' : 'border-[#1B4332]/10'
                              }`}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => exportPackageToExcel(pkg)}
                                title={`Ekspor ${pkg.code} ke Excel`}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                                  isSel
                                    ? 'bg-white/15 hover:bg-white/25 text-[#FDF6E3]'
                                    : 'bg-white hover:bg-[#E9F5DB] text-[#1B4332] border border-[#1B4332]/15'
                                }`}
                              >
                                <Download className="w-3 h-3" />
                                Ekspor
                              </button>

                              <label
                                title={`Impor soal ke ${pkg.code}`}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-colors ${
                                  isSel
                                    ? 'bg-white/15 hover:bg-white/25 text-[#FDF6E3]'
                                    : 'bg-white hover:bg-[#E9F5DB] text-[#1B4332] border border-[#1B4332]/15'
                                }`}
                              >
                                <Upload className="w-3 h-3" />
                                Impor
                                <input
                                  type="file"
                                  accept=".xlsx,.xls,.csv,.json"
                                  onChange={(e) => handleImportQuestions(e, pkg.id)}
                                  className="hidden"
                                />
                              </label>

                              {isSuperAdmin &&
                                (confirmDeletePkgId === pkg.id ? (
                                  <div className="flex items-center gap-1 ml-auto">
                                    <button
                                      type="button"
                                      onClick={() => handleDeletePackage(pkg.id)}
                                      className="px-2 py-1 rounded-lg text-[11px] font-bold bg-red-600 hover:bg-red-700 text-white"
                                    >
                                      Ya, Hapus
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeletePkgId(null)}
                                      className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-gray-200 text-gray-800"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeletePkgId(pkg.id)}
                                    title={`Hapus ${pkg.code}`}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold ml-auto transition-colors ${
                                      isSel
                                        ? 'bg-red-500/80 hover:bg-red-500 text-white'
                                        : 'bg-red-50 hover:bg-red-100 text-red-700'
                                    }`}
                                  >
                                    <Trash2 className="w-3 h-3" />
                                    Hapus
                                  </button>
                                ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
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
                    placeholder="Kode Paket (mis. PKT-5)"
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

              {/* Selected Package Details & Authentic Live Question Display */}
              <div className="lg:col-span-2 bg-white rounded-2xl border border-[#1B4332]/15 p-6 space-y-5">
                {selectedPkg ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1B4332]/10">
                      <div>
                        <p className="text-xs font-bold text-[#D97706]">{selectedPkg.code}</p>
                        <h3 className="font-display text-xl font-bold">{selectedPkg.name}</h3>
                        <p className="text-xs text-[#1B4332]/70 mt-0.5">{selectedPkg.description}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold cursor-pointer">
                          <Upload className="w-3.5 h-3.5" />
                          Impor Excel/CSV/JSON
                          <input
                            type="file"
                            accept=".xlsx,.xls,.csv,.json"
                            onChange={(e) => handleImportQuestions(e, selectedPkg.id)}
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

                    {/* Filter, Search & View Mode Controls for Live Question View */}
                    <div className="flex flex-wrap items-center justify-between gap-3 bg-[#FDF6E3]/60 border border-[#1B4332]/10 rounded-xl p-3">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          { id: 'ALL', label: 'Semua' },
                          { id: 'PG', label: 'PG' },
                          { id: 'PG_ANALITIS', label: 'PG Analitis' },
                          { id: 'PGK', label: 'PGK' },
                          { id: 'BS', label: 'Benar-Salah' },
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() =>
                              setQTypeFilter(f.id as 'ALL' | 'PG' | 'PG_ANALITIS' | 'PGK' | 'BS')
                            }
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                              qTypeFilter === f.id
                                ? 'bg-[#1B4332] text-[#FDF6E3]'
                                : 'bg-white text-[#1B4332]/80 border border-[#1B4332]/15 hover:bg-[#E9F5DB]'
                            }`}
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={qSearch}
                          onChange={(e) => setQSearch(e.target.value)}
                          placeholder="Cari stimulus / soal / topik..."
                          className="px-3 py-1.5 rounded-lg bg-white border border-[#1B4332]/20 text-xs w-48"
                        />
                        <div className="inline-flex rounded-lg bg-white border border-[#1B4332]/15 p-0.5">
                          <button
                            type="button"
                            onClick={() => setQDisplayMode('full')}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                              qDisplayMode === 'full'
                                ? 'bg-[#F59E0B] text-[#1B4332]'
                                : 'text-[#1B4332]/70'
                            }`}
                          >
                            Tampilan Nyata
                          </button>
                          <button
                            type="button"
                            onClick={() => setQDisplayMode('compact')}
                            className={`px-2.5 py-1 rounded-md text-xs font-bold transition-colors ${
                              qDisplayMode === 'compact'
                                ? 'bg-[#F59E0B] text-[#1B4332]'
                                : 'text-[#1B4332]/70'
                            }`}
                          >
                            Ringkas
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Question Cards */}
                    <div className="space-y-4 max-h-[680px] overflow-y-auto pr-1">
                      {selectedPkg.questions
                        .map((q, origIdx) => ({ q, origIdx }))
                        .filter(({ q }) => {
                          if (qTypeFilter === 'PG' && !(q.type === 'PG' && !q.isAnalyticalEssay)) return false;
                          if (qTypeFilter === 'PG_ANALITIS' && !q.isAnalyticalEssay) return false;
                          if (qTypeFilter === 'PGK' && q.type !== 'PGK') return false;
                          if (qTypeFilter === 'BS' && q.type !== 'BS') return false;
                          if (qSearch.trim()) {
                            const needle = qSearch.trim().toLowerCase();
                            return (
                              q.question.toLowerCase().includes(needle) ||
                              q.stimulus.toLowerCase().includes(needle) ||
                              q.topic.toLowerCase().includes(needle)
                            );
                          }
                          return true;
                        })
                        .map(({ q, origIdx }) => {
                          const letters = ['A', 'B', 'C', 'D', 'E'];
                          const typeTag = q.isAnalyticalEssay
                            ? 'PG Analitis (Paragraf)'
                            : q.type === 'BS' && q.bsStatements?.length
                              ? `Benar / Salah (${q.bsStatements.length} Pernyataan)`
                              : q.type === 'PGK'
                                ? 'Pilihan Ganda Kompleks'
                                : q.type === 'BS'
                                  ? 'Benar / Salah'
                                  : 'Pilihan Ganda';
                          const isMultiBs =
                            q.type === 'BS' && Array.isArray(q.bsStatements) && q.bsStatements.length > 0;

                          return (
                            <article
                              key={q.id}
                              className="p-4 sm:p-5 rounded-2xl bg-[#FDF6E3]/55 border border-[#1B4332]/15 space-y-3"
                            >
                              {/* Top Bar of Question Card */}
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="px-2.5 py-0.5 rounded-lg bg-[#1B4332] text-[#FDF6E3] text-xs font-bold">
                                    No. {origIdx + 1}
                                  </span>
                                  <span className="px-2.5 py-0.5 rounded-lg bg-[#FEF3C7] border border-[#F59E0B]/40 text-[#92400E] text-xs font-bold">
                                    {typeTag}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-lg bg-white border border-[#1B4332]/15 text-xs font-bold text-[#1B4332]">
                                    {q.cognitiveLevel}
                                  </span>
                                  <span className="text-xs font-semibold text-[#1B4332]/75">
                                    {q.topic}
                                  </span>
                                </div>

                                <div className="flex items-center gap-1.5 shrink-0">
                                  <button
                                    type="button"
                                    onClick={() => setPreviewQuestionIdx(origIdx)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332] text-xs font-bold"
                                  >
                                    <Eye className="w-3.5 h-3.5" />
                                    Uji Pratinjau
                                  </button>
                                  {isSuperAdmin && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onUpdatePackages(
                                          packages.map((p) =>
                                            p.id === selectedPkg.id
                                              ? {
                                                  ...p,
                                                  questions: p.questions.filter((item) => item.id !== q.id),
                                                }
                                              : p
                                          )
                                        );
                                        onNotify('info', 'Butir Soal Dihapus');
                                      }}
                                      aria-label="Hapus butir soal"
                                      className="p-1.5 rounded-lg text-red-700 hover:bg-red-100"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              {/* Stimulus + Pertanyaan */}
                              {qDisplayMode === 'full' && q.stimulus && (
                                <div className="bg-white rounded-xl border border-[#1B4332]/10 p-3.5 text-xs sm:text-sm text-[#1B4332]/85 leading-relaxed">
                                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#D97706] mb-1">
                                    Stimulus
                                  </p>
                                  <p>{q.stimulus}</p>
                                </div>
                              )}

                              <p className="text-sm sm:text-base font-semibold text-[#1B4332] leading-relaxed">
                                {q.question}
                              </p>

                              {/* Full Real Options / BS Table in Tampilan Nyata */}
                              {qDisplayMode === 'full' && (
                                <>
                                  {isMultiBs && q.bsStatements ? (
                                    <div className="bg-white rounded-xl border border-[#1B4332]/15 overflow-hidden text-xs sm:text-sm">
                                      <table className="w-full text-left border-collapse">
                                        <thead>
                                          <tr className="bg-[#1B4332]/5 border-b border-[#1B4332]/15 font-bold text-[#1B4332]">
                                            <th className="py-2 px-3 w-10 text-center">No</th>
                                            <th className="py-2 px-3">Pernyataan</th>
                                            <th className="py-2 px-3 w-28 text-center">Kunci</th>
                                          </tr>
                                        </thead>
                                        <tbody className="divide-y divide-[#1B4332]/10">
                                          {q.bsStatements.map((st, sIdx) => (
                                            <tr key={sIdx}>
                                              <td className="py-2 px-3 text-center font-bold">{sIdx + 1}</td>
                                              <td className="py-2 px-3 text-[#1B4332]">{st.text}</td>
                                              <td className="py-2 px-3 text-center">
                                                <span
                                                  className={`inline-block px-2 py-0.5 rounded text-xs font-bold ${
                                                    st.isTrue
                                                      ? 'bg-emerald-100 text-emerald-800'
                                                      : 'bg-red-100 text-red-800'
                                                  }`}
                                                >
                                                  {st.isTrue ? 'Benar' : 'Salah'}
                                                </span>
                                              </td>
                                            </tr>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                  ) : (
                                    <div className="space-y-2">
                                      {q.options.map((opt, oIdx) => {
                                        const isKey = q.correctIndices.includes(oIdx);
                                        return (
                                          <div
                                            key={oIdx}
                                            className={`px-3.5 py-2.5 rounded-xl border flex items-start gap-2.5 text-xs sm:text-sm ${
                                              isKey
                                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                                : 'bg-white border-[#1B4332]/10 text-[#1B4332]'
                                            }`}
                                          >
                                            <span
                                              className={`w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                                                isKey
                                                  ? 'bg-emerald-600 text-white'
                                                  : 'bg-[#FDF6E3] text-[#1B4332] border border-[#1B4332]/20'
                                              }`}
                                            >
                                              {q.type === 'BS'
                                                ? oIdx === 0
                                                  ? 'B'
                                                  : 'S'
                                                : letters[oIdx] || oIdx + 1}
                                            </span>
                                            <span
                                              className={`flex-1 leading-relaxed ${
                                                q.isAnalyticalEssay ? 'whitespace-pre-line text-justify' : ''
                                              }`}
                                            >
                                              {opt}
                                            </span>
                                            {isKey && (
                                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-600 text-white text-[11px] font-bold shrink-0">
                                                <CheckCircle2 className="w-3 h-3" />
                                                Kunci
                                              </span>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}

                                  {q.explanation && (
                                    <div className="bg-[#FFFBEB] border border-[#F59E0B]/30 rounded-xl p-3 text-xs text-[#78350F] leading-relaxed">
                                      <strong>Pembahasan:</strong> {q.explanation}
                                    </div>
                                  )}
                                </>
                              )}
                            </article>
                          );
                        })}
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
                <p className="text-xs text-[#1B4332]/75">
                  Total {results.length} riwayat tercatat
                  {selectedResultIds.length > 0 ? ` · ${selectedResultIds.length} data dipilih` : ''}.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchResult}
                  onChange={(e) => setSearchResult(e.target.value)}
                  placeholder="Cari nama / kelas / absen..."
                  className="px-3 py-2 rounded-xl border border-[#1B4332]/20 text-xs w-48"
                />
                <button
                  type="button"
                  onClick={() => exportResultsToExcel(exportTargetResults)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#E9F5DB] hover:bg-[#D8F3DC] text-xs font-bold"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
                </button>
                <button
                  type="button"
                  onClick={() => exportResultsToCsv(exportTargetResults)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FDF6E3] border border-[#1B4332]/15 text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5" /> CSV
                </button>
                <button
                  type="button"
                  onClick={() => exportResultsToWord(exportTargetResults)}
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
                          setSelectedResultIds([]);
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

            {/* Selection Action Bar */}
            {selectedResultIds.length > 0 && (
              <div className="no-print flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#FFFBEB] border border-[#F59E0B]">
                <span className="text-xs font-bold text-[#78350F]">
                  {selectedResultIds.length} baris rekap siswa dipilih
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedResultIds.length === 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = results.find((r) => r.id === selectedResultIds[0]);
                        if (chosen) handleOpenEditResult(chosen);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit Data Terpilih
                    </button>
                  )}

                  {isSuperAdmin &&
                    (confirmDeleteSelected ? (
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onUpdateResults(results.filter((r) => !selectedResultIds.includes(r.id)));
                            setSelectedResultIds([]);
                            setConfirmDeleteSelected(false);
                            onNotify('info', 'Data Terpilih Dihapus');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                        >
                          Ya, Hapus ({selectedResultIds.length})
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteSelected(false)}
                          className="px-3 py-1.5 rounded-lg bg-white border border-gray-300 text-gray-700 text-xs font-semibold"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteSelected(true)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 text-xs font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Hapus Terpilih
                      </button>
                    ))}

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedResultIds([]);
                      setConfirmDeleteSelected(false);
                    }}
                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#1B4332]/75 hover:bg-white"
                  >
                    Bersihkan Pilihan
                  </button>
                </div>
              </div>
            )}

            {/* Inline Edit Modal for Selected Student Result */}
            {editingResultId && (
              <form
                onSubmit={handleSaveEditedResult}
                className="no-print bg-[#FDF6E3] border-2 border-[#F59E0B] rounded-2xl p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#D97706]">Edit Rekap Peserta</p>
                    <h3 className="font-display text-lg font-bold text-[#1B4332]">
                      Perbarui Identitas & Nilai Siswa
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditingResultId(null)}
                    aria-label="Tutup form edit rekap"
                    className="p-1.5 rounded-lg text-[#1B4332]/70 hover:bg-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Nama Lengkap Siswa</label>
                    <input
                      type="text"
                      required
                      value={editResName}
                      onChange={(e) => setEditResName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Kelas</label>
                    <input
                      type="text"
                      required
                      value={editResClass}
                      onChange={(e) => setEditResClass(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">No. Absen / NIS</label>
                    <input
                      type="text"
                      required
                      value={editResAbsen}
                      onChange={(e) => setEditResAbsen(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Paket Soal</label>
                    <select
                      value={editResPkgId}
                      onChange={(e) => setEditResPkgId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
                    >
                      {packages.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.code} — {p.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1">Jumlah Benar</label>
                    <input
                      type="number"
                      min={0}
                      max={editResTotal}
                      value={editResCorrect}
                      onChange={(e) => {
                        const c = Math.max(0, Math.min(editResTotal, Number(e.target.value) || 0));
                        setEditResCorrect(c);
                        setEditResScore(Math.round((c / Math.max(1, editResTotal)) * 100));
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Total Soal</label>
                    <input
                      type="number"
                      min={1}
                      max={200}
                      value={editResTotal}
                      onChange={(e) => {
                        const t = Math.max(1, Number(e.target.value) || 1);
                        const c = Math.min(editResCorrect, t);
                        setEditResTotal(t);
                        setEditResCorrect(c);
                        setEditResScore(Math.round((c / t) * 100));
                      }}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm font-mono tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">
                      Nilai Akhir ({editResScore >= settings.kkm ? 'TUNTAS' : 'REMEDIAL'})
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editResScore}
                      onChange={(e) => setEditResScore(Math.max(0, Math.min(100, Number(e.target.value) || 0)))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm font-mono font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Durasi (Detik)</label>
                    <input
                      type="number"
                      min={0}
                      value={editResDurationSec}
                      onChange={(e) => setEditResDurationSec(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm font-mono tabular-nums"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingResultId(null)}
                    className="px-4 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-xs font-semibold text-[#1B4332]"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#1B4332]/15 text-[#1B4332]/75">
                    <th className="py-3 px-2 no-print">
                      <input
                        type="checkbox"
                        checked={allFilteredSelected}
                        onChange={toggleSelectAllResults}
                        aria-label="Pilih semua data rekap"
                        className="w-4 h-4 accent-[#1B4332] cursor-pointer"
                      />
                    </th>
                    <th className="py-3 px-3">No</th>
                    <th className="py-3 px-3">Nama Siswa</th>
                    <th className="py-3 px-3">Kelas / Absen</th>
                    <th className="py-3 px-3">Paket</th>
                    <th className="py-3 px-3">Benar/Total</th>
                    <th className="py-3 px-3">Nilai</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-3">Durasi</th>
                    <th className="py-3 px-3 text-right no-print">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1B4332]/10 tabular-nums">
                  {filteredResults.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-8 text-center text-[#1B4332]/60">
                        Belum ada data hasil ujian siswa yang tercatat.
                      </td>
                    </tr>
                  ) : (
                    filteredResults.map((r, i) => {
                      const isChecked = selectedResultIds.includes(r.id);
                      const isEditingRow = editingResultId === r.id;
                      return (
                        <tr
                          key={r.id}
                          className={
                            isEditingRow
                              ? 'bg-[#FFFBEB]'
                              : isChecked
                                ? 'bg-[#E9F5DB]/50'
                                : 'hover:bg-[#FDF6E3]/50'
                          }
                        >
                          <td className="py-3 px-2 no-print">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => toggleSelectResult(r.id)}
                              aria-label={`Pilih ${r.studentName}`}
                              className="w-4 h-4 accent-[#1B4332] cursor-pointer"
                            />
                          </td>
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
                          <td className="py-3 px-3 text-right no-print">
                            <div className="inline-flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEditResult(r)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#78350F] text-xs font-semibold"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                                Edit
                              </button>

                              {isSuperAdmin &&
                                (confirmDeleteResultId === r.id ? (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        onUpdateResults(results.filter((item) => item.id !== r.id));
                                        setSelectedResultIds((prev) => prev.filter((id) => id !== r.id));
                                        if (editingResultId === r.id) setEditingResultId(null);
                                        setConfirmDeleteResultId(null);
                                        onNotify('info', 'Data Siswa Dihapus', r.studentName);
                                      }}
                                      className="px-2 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold"
                                    >
                                      Ya
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteResultId(null)}
                                      className="px-2 py-1.5 rounded-lg bg-gray-100 text-gray-700 text-xs font-semibold"
                                    >
                                      Batal
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteResultId(r.id)}
                                    aria-label={`Hapus hasil ${r.studentName}`}
                                    className="p-1.5 rounded-lg text-red-700 bg-red-50 hover:bg-red-100"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })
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
                  <input
                    type="email"
                    value={tEmail}
                    onChange={(e) => setTEmail(e.target.value)}
                    placeholder="Email Google Guru (opsional untuk Sync Cloud)"
                    className="sm:col-span-2 px-3 py-2 rounded-xl bg-white border border-[#1B4332]/20 text-sm"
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
                          {t.email ? ` · Google: ${t.email}` : ''}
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
        </main>
      </div>

      {/* Live Student Question Modal Preview for Teachers */}
      <QuestionModal
        question={
          previewQuestionIdx !== null && selectedPkg
            ? selectedPkg.questions[previewQuestionIdx] || null
            : null
        }
        questionNumber={(previewQuestionIdx ?? 0) + 1}
        totalQuestions={selectedPkg?.questions.length || 0}
        onComplete={() => setPreviewQuestionIdx(null)}
        previewMode
        onClosePreview={() => setPreviewQuestionIdx(null)}
      />
    </div>
  );
};
