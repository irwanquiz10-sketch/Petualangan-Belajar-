import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Lock,
  Menu,
  MessageCircle,
  Play,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminLoginModal } from './components/AdminLoginModal';
import { ExamGateModal } from './components/ExamGateModal';
import { Hero2DShowcase } from './components/Hero2DShowcase';
import { GlossaryModal } from './components/GlossaryModal';
import { MaterialViewerModal } from './components/MaterialViewerModal';
import { PlatformerGame } from './components/PlatformerGame';
import { ResultScreen } from './components/ResultScreen';
import { StudentRegistrationModal } from './components/StudentRegistrationModal';
import { ToastContainer } from './components/ToastContainer';
import { auth, testConnection } from './firebase';
import {
  clearResultsInCloud,
  ensureInitialCloudSeed,
  forcePullCloudSnapshot,
  forcePushLocalSnapshotToCloud,
  incrementDistCounterInCloud,
  saveExamSettingsToCloud,
  saveWebhookUrlToCloud,
  signInWithGoogleAdmin,
  signOutCloudAdmin,
  submitStudentResultToCloud,
  subscribeAdminSettings,
  subscribeDistCounter,
  subscribeExamSettings,
  subscribeMaterials,
  subscribePackages,
  subscribeResults,
  subscribeTeachers,
  syncMaterialsToCloud,
  syncPackagesToCloud,
  syncResultsToCloud,
  syncTeachersToCloud,
  verifyGoogleAdminUser,
} from './utils/cloudSync';
import {
  AdminSession,
  ExamPackage,
  ExamSettings,
  GlossaryCard,
  StudentIdentity,
  StudentResult,
  StudyMaterial,
  TeacherAccount,
  ToastMessage,
} from './types/nusaquest';
import { formatClockHHMMSS, isSafeWebhookUrl, isWithinSchedule } from './utils/helpers';
import {
  getDistributionCounter,
  incrementDistributionCounter,
  loadExamSettings,
  loadGlossary,
  loadMaterials,
  loadPackages,
  loadResults,
  loadTeachers,
  loadWebhookUrl,
  saveExamSettings,
  saveMaterials,
  savePackages,
  saveResults,
  saveTeachers,
  saveWebhookUrl,
} from './utils/storage';

type ViewMode = 'landing' | 'playing' | 'result' | 'admin';

export default function App() {
  const [packages, setPackages] = useState<ExamPackage[]>(() => loadPackages());
  const [materials, setMaterials] = useState<StudyMaterial[]>(() => loadMaterials());
  const [glossary] = useState<GlossaryCard[]>(() => loadGlossary());
  const [settings, setSettings] = useState<ExamSettings>(() => loadExamSettings());
  const [results, setResults] = useState<StudentResult[]>(() => loadResults());
  const [teachers, setTeachers] = useState<TeacherAccount[]>(() => loadTeachers());
  const [webhookUrl, setWebhookUrl] = useState<string>(() => loadWebhookUrl());
  const [distCounter, setDistCounter] = useState<number>(() => getDistributionCounter());

  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);
  const [cloudAdminSession, setCloudAdminSession] = useState<AdminSession | null>(null);
  const [syncingCloud, setSyncingCloud] = useState<boolean>(false);
  const cloudInitializedRef = useRef<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Modals
  const [gateOpen, setGateOpen] = useState(false);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerMatId, setViewerMatId] = useState<string | undefined>(undefined);
  const [viewerMode, setViewerMode] = useState<'interactive' | 'original'>('interactive');
  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [regOpen, setRegOpen] = useState(false);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);

  // Active Game / Result Session
  const [activeStudent, setActiveStudent] = useState<StudentIdentity | null>(null);
  const [activePackage, setActivePackage] = useState<ExamPackage | null>(null);
  const [latestResult, setLatestResult] = useState<StudentResult | null>(null);

  // Live Clock for Landing Status
  const [now, setNow] = useState<Date>(() => new Date());
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const notify = useCallback(
    (type: ToastMessage['type'], title: string, message?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 4200);
    },
    []
  );

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Test Firestore connection & monitor Google Admin auth state
  useEffect(() => {
    void testConnection();
    const unsubAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCloudAdminSession(null);
        return;
      }
      const verified = await verifyGoogleAdminUser(user);
      if (verified.ok) {
        const sessionObj: AdminSession = {
          role: verified.role,
          username: verified.username,
          fullName: verified.fullName,
          email: verified.email,
          isCloudSynced: true,
        };

        try {
          await ensureInitialCloudSeed(verified.role === 'superadmin', {
            packages: loadPackages(),
            materials: loadMaterials(),
            settings: loadExamSettings(),
            results: loadResults(),
            teachers: loadTeachers(),
            webhookUrl: loadWebhookUrl(),
            distCounter: getDistributionCounter(),
          });
        } finally {
          cloudInitializedRef.current = true;
          setCloudAdminSession(sessionObj);
          setAdminSession((prev) => (prev ? sessionObj : prev));
        }
      } else {
        setCloudAdminSession(null);
      }
    });

    return () => unsubAuth();
  }, []);

  // Real-time Public Firestore Sync (Settings, Packages, Materials, DistCounter)
  useEffect(() => {
    const isCloudAdmin = Boolean(cloudAdminSession);
    const unsubSettings = subscribeExamSettings((cloudSettings) => {
      if (cloudSettings) {
        cloudInitializedRef.current = true;
        setSettings(cloudSettings);
        saveExamSettings(cloudSettings);
      }
    });
    const unsubCounter = subscribeDistCounter((counter) => {
      setDistCounter(counter);
    });
    const unsubPackages = subscribePackages(isCloudAdmin, (cloudPkgs, isEmpty) => {
      if (!isEmpty || cloudInitializedRef.current) {
        setPackages(cloudPkgs);
        savePackages(cloudPkgs);
      }
    });
    const unsubMaterials = subscribeMaterials(isCloudAdmin, (cloudMats, isEmpty) => {
      if (!isEmpty || cloudInitializedRef.current) {
        setMaterials(cloudMats);
        saveMaterials(cloudMats);
      }
    });

    return () => {
      unsubSettings();
      unsubCounter();
      unsubPackages();
      unsubMaterials();
    };
  }, [cloudAdminSession]);

  // Real-time Admin Firestore Sync (Results, Webhook, Teachers)
  useEffect(() => {
    if (!cloudAdminSession) return;
    const unsubResults = subscribeResults((cloudResults) => {
      setResults(cloudResults);
      saveResults(cloudResults);
    });
    const unsubAdminSet =
      cloudAdminSession.role === 'superadmin'
        ? subscribeAdminSettings((cloudWebhook) => {
            setWebhookUrl(cloudWebhook);
            saveWebhookUrl(cloudWebhook);
          })
        : () => {};
    const unsubTeachers =
      cloudAdminSession.role === 'superadmin'
        ? subscribeTeachers((cloudTeachers) => {
            setTeachers(cloudTeachers);
            saveTeachers(cloudTeachers);
          })
        : () => {};

    return () => {
      unsubResults();
      unsubAdminSet();
      unsubTeachers();
    };
  }, [cloudAdminSession]);

  const activePackages = useMemo(() => packages.filter((p) => p.active && p.questions.length > 0), [packages]);
  const gateOpenNow = useMemo(() => isWithinSchedule(settings, now), [settings, now]);

  const runWithCloudSyncIndicator = useCallback(async (task: () => Promise<void>) => {
    setSyncingCloud(true);
    const minVisibleDelay = new Promise((resolve) => setTimeout(resolve, 650));
    try {
      await Promise.all([task(), minVisibleDelay]);
    } finally {
      setSyncingCloud(false);
    }
  }, []);

  const handleUpdateSettings = (next: ExamSettings) => {
    setSettings(next);
    saveExamSettings(next);
    if (cloudAdminSession) {
      void runWithCloudSyncIndicator(() => saveExamSettingsToCloud(next)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Pengaturan gagal disimpan ke database cloud.');
      });
    }
  };

  const handleUpdatePackages = (next: ExamPackage[]) => {
    const isSuper = adminSession?.role === 'superadmin';
    if (!isSuper) {
      const nextById = new Map(next.map((p) => [p.id, p]));
      const removedPackage = packages.some((oldP) => !nextById.has(oldP.id));
      const shrunkQuestions = packages.some((oldP) => {
        const updated = nextById.get(oldP.id);
        return updated && updated.questions.length < oldP.questions.length;
      });
      if (removedPackage || shrunkQuestions) {
        notify('warning', 'Akses Dibatasi', 'Admin guru tidak dapat menghapus paket atau butir soal.');
        return;
      }
    }

    const prev = packages;
    setPackages(next);
    savePackages(next);
    if (cloudAdminSession) {
      void runWithCloudSyncIndicator(() => syncPackagesToCloud(prev, next)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Perubahan paket soal gagal disinkronkan ke cloud.');
      });
    }
  };

  const handleUpdateMaterials = (next: StudyMaterial[]) => {
    const isSuper = adminSession?.role === 'superadmin';
    if (!isSuper) {
      const nextIds = new Set(next.map((m) => m.id));
      const removedMaterial = materials.some((m) => !nextIds.has(m.id));
      const shrunkChapters = materials.some((oldM) => {
        const updated = next.find((m) => m.id === oldM.id);
        return updated && updated.chapters.length < oldM.chapters.length;
      });
      if (removedMaterial || shrunkChapters) {
        notify('warning', 'Akses Dibatasi', 'Admin guru tidak dapat menghapus materi atau bab.');
        return;
      }
    }

    const prev = materials;
    setMaterials(next);
    saveMaterials(next);
    if (cloudAdminSession) {
      void runWithCloudSyncIndicator(() => syncMaterialsToCloud(prev, next)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Perubahan materi & kisi-kisi gagal disinkronkan.');
      });
    }
  };

  const handleUpdateTeachers = (next: TeacherAccount[]) => {
    if (adminSession?.role !== 'superadmin') return;
    const prev = teachers;
    setTeachers(next);
    saveTeachers(next);
    if (cloudAdminSession?.role === 'superadmin') {
      void runWithCloudSyncIndicator(() => syncTeachersToCloud(prev, next)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Perubahan akun guru gagal disinkronkan.');
      });
    }
  };

  const handleUpdateWebhookUrl = (url: string) => {
    if (adminSession?.role !== 'superadmin') return;
    setWebhookUrl(url);
    saveWebhookUrl(url);
    if (cloudAdminSession?.role === 'superadmin') {
      void runWithCloudSyncIndicator(() => saveWebhookUrlToCloud(url)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'URL webhook gagal disimpan ke cloud.');
      });
    }
  };

  const handleUpdateResults = (next: StudentResult[]) => {
    const isSuper = adminSession?.role === 'superadmin';
    if (!isSuper) {
      const nextIds = new Set(next.map((r) => r.id));
      if (results.some((r) => !nextIds.has(r.id))) {
        notify('warning', 'Akses Dibatasi', 'Admin guru tidak dapat menghapus data hasil siswa.');
        return;
      }
    }

    const prev = results;
    setResults(next);
    saveResults(next);
    if (cloudAdminSession) {
      void runWithCloudSyncIndicator(() => syncResultsToCloud(prev, next)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Pembaruan rekap siswa gagal disinkronkan.');
      });
    }
  };

  const handleClearResults = () => {
    if (adminSession?.role !== 'superadmin') {
      notify('warning', 'Akses Dibatasi', 'Hanya Super Admin yang dapat menghapus seluruh rekap.');
      return;
    }
    const prev = results;
    setResults([]);
    saveResults([]);
    if (cloudAdminSession?.role === 'superadmin') {
      void runWithCloudSyncIndicator(() => clearResultsInCloud(prev)).catch(() => {
        notify('error', 'Gagal Sinkron Cloud', 'Penghapusan seluruh rekap gagal disinkronkan.');
      });
    }
  };

  const openMaterialViewer = (materialId?: string, mode: 'interactive' | 'original' = 'interactive') => {
    setViewerMatId(materialId);
    setViewerMode(mode);
    setViewerOpen(true);
  };

  const handleStartGame = (identity: StudentIdentity, assignedPkg: ExamPackage) => {
    const nextCounter = incrementDistributionCounter();
    setDistCounter(nextCounter);
    void incrementDistCounterInCloud();
    setActiveStudent(identity);
    setActivePackage(assignedPkg);
    setRegOpen(false);
    setGateOpen(false);
    setViewerOpen(false);
    setViewMode('playing');
  };

  const handleFinishExam = (result: StudentResult) => {
    const updated = [result, ...results];
    setResults(updated);
    saveResults(updated);
    setLatestResult(result);
    setViewMode('result');

    // Sync student exam result to shared Firestore database (Draft & Deployed stay synced)
    void submitStudentResultToCloud(result).catch(() => {
      notify(
        'warning',
        'Tersimpan Lokal',
        'Nilai disimpan secara lokal, tetapi sinkronisasi ke database cloud terkendala jaringan.'
      );
    });

    // Optional Google Sheets Webhook sync
    if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
      fetch(webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          type: 'NUSAQUEST_EXAM_RESULT',
          studentName: result.studentName,
          className: result.className,
          absen: result.absen,
          packageName: result.packageName,
          score: result.score,
          correctCount: result.correctCount,
          totalQuestions: result.totalQuestions,
          status: result.status,
          durationSeconds: result.durationSeconds,
          completedAt: result.completedAt,
        }),
      }).catch(() => {
        // Silent fallback when offline
      });
    }
  };

  const handleConnectCloudSync = async () => {
    const res = await signInWithGoogleAdmin();
    if (res.ok) {
      const sessionObj: AdminSession = {
        role: res.role,
        username: res.username,
        fullName: res.fullName,
        email: res.email,
        isCloudSynced: true,
      };
      cloudInitializedRef.current = true;
      setCloudAdminSession(sessionObj);
      setAdminSession(sessionObj);
      notify('success', 'Cloud Sync Terhubung', `Masuk sebagai ${res.email || res.fullName}.`);
    } else {
      notify('error', 'Gagal Menghubungkan Cloud', res.message);
    }
  };

  const handleForcePushLocalToCloud = async () => {
    if (cloudAdminSession?.role !== 'superadmin') {
      notify('warning', 'Akses Super Admin', 'Masuk dengan Google Super Admin untuk mengunggah paksa data lokal ke cloud.');
      return;
    }
    setSyncingCloud(true);
    const minDelay = new Promise((resolve) => setTimeout(resolve, 650));
    try {
      await Promise.all([
        forcePushLocalSnapshotToCloud({
          packages,
          materials,
          settings,
          results,
          teachers,
          webhookUrl,
          distCounter,
        }),
        minDelay,
      ]);
      notify(
        'success',
        'Sinkronisasi Draf → Cloud Selesai',
        'Seluruh paket soal, materi, pengaturan, akun guru, dan rekap kini identik dengan versi deploy.'
      );
    } catch {
      notify('error', 'Gagal Sinkronisasi', 'Tidak dapat mengunggah data lokal ke database cloud.');
    } finally {
      setSyncingCloud(false);
    }
  };

  const handleForcePullFromCloud = async () => {
    setSyncingCloud(true);
    const minDelay = new Promise((resolve) => setTimeout(resolve, 650));
    try {
      const isCloudAdmin = Boolean(cloudAdminSession);
      const isSuper = cloudAdminSession?.role === 'superadmin';
      const [pulled] = await Promise.all([
        forcePullCloudSnapshot(isCloudAdmin, isSuper),
        minDelay,
      ]);

      if (pulled.packages) {
        setPackages(pulled.packages);
        savePackages(pulled.packages);
      }
      if (pulled.materials) {
        setMaterials(pulled.materials);
        saveMaterials(pulled.materials);
      }
      if (pulled.settings) {
        setSettings(pulled.settings);
        saveExamSettings(pulled.settings);
      }
      if (pulled.results) {
        setResults(pulled.results);
        saveResults(pulled.results);
      }
      if (pulled.teachers) {
        setTeachers(pulled.teachers);
        saveTeachers(pulled.teachers);
      }
      if (typeof pulled.webhookUrl === 'string') {
        setWebhookUrl(pulled.webhookUrl);
        saveWebhookUrl(pulled.webhookUrl);
      }
      const pkgCount = pulled.packages?.length ?? packages.length;
      const matCount = pulled.materials?.length ?? materials.length;
      const resCount = pulled.results?.length ?? results.length;
      notify(
        'success',
        'Sinkronisasi Database Selesai',
        `Data tersinkron: ${pkgCount} paket soal, ${matCount} materi, dan ${resCount} rekap siswa.`
      );
    } catch {
      notify('error', 'Gagal Menarik Data', 'Periksa koneksi internet atau status login Google Anda.');
    } finally {
      setSyncingCloud(false);
    }
  };

  const handleInteractiveCloudSync = async () => {
    if (!cloudAdminSession) {
      await handleConnectCloudSync();
      return;
    }
    setSyncingCloud(true);
    const minDelay = new Promise((resolve) => setTimeout(resolve, 650));
    try {
      const isSuper = cloudAdminSession.role === 'superadmin';
      await ensureInitialCloudSeed(isSuper, {
        packages,
        materials,
        settings,
        results,
        teachers,
        webhookUrl,
        distCounter,
      });
      const [pulled] = await Promise.all([
        forcePullCloudSnapshot(true, isSuper),
        minDelay,
      ]);
      if (pulled.packages) {
        setPackages(pulled.packages);
        savePackages(pulled.packages);
      }
      if (pulled.materials) {
        setMaterials(pulled.materials);
        saveMaterials(pulled.materials);
      }
      if (pulled.settings) {
        setSettings(pulled.settings);
        saveExamSettings(pulled.settings);
      }
      if (pulled.results) {
        setResults(pulled.results);
        saveResults(pulled.results);
      }
      if (pulled.teachers) {
        setTeachers(pulled.teachers);
        saveTeachers(pulled.teachers);
      }
      if (typeof pulled.webhookUrl === 'string') {
        setWebhookUrl(pulled.webhookUrl);
        saveWebhookUrl(pulled.webhookUrl);
      }
      const pkgCount = pulled.packages?.length ?? packages.length;
      const matCount = pulled.materials?.length ?? materials.length;
      const resCount = pulled.results?.length ?? results.length;
      notify(
        'success',
        'Database Draf & Deploy Sinkron',
        `Sinkronisasi selesai: ${pkgCount} paket soal, ${matCount} materi, dan ${resCount} rekap siswa.`
      );
    } catch {
      notify('error', 'Gagal Sinkronisasi Database', 'Terjadi kendala saat menyambung ke server database cloud.');
    } finally {
      setSyncingCloud(false);
    }
  };

  const handleAdminButtonClick = () => {
    if (adminSession) {
      setViewMode('admin');
    } else if (cloudAdminSession) {
      setAdminSession(cloudAdminSession);
      setViewMode('admin');
    } else {
      setAdminLoginOpen(true);
    }
  };

  const adminButtonLabel = adminSession
    ? adminSession.role === 'superadmin'
      ? 'Dashboard Super Admin'
      : 'Dashboard Guru'
    : 'Login Guru / Admin';

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {viewMode === 'playing' && activeStudent && activePackage ? (
        <PlatformerGame
          student={activeStudent}
          examPackage={activePackage}
          settings={settings}
          onFinishExam={handleFinishExam}
          onNotify={notify}
        />
      ) : viewMode === 'result' && latestResult ? (
        <ResultScreen
          result={latestResult}
          kkm={settings.kkm}
          onBackHome={() => setViewMode('landing')}
        />
      ) : viewMode === 'admin' && adminSession ? (
        <AdminDashboard
          session={adminSession}
          settings={settings}
          packages={packages}
          materials={materials}
          results={results}
          teachers={teachers}
          webhookUrl={webhookUrl}
          onUpdateSettings={handleUpdateSettings}
          onUpdatePackages={handleUpdatePackages}
          onUpdateMaterials={handleUpdateMaterials}
          onUpdateResults={handleUpdateResults}
          onClearResults={handleClearResults}
          onUpdateTeachers={handleUpdateTeachers}
          onUpdateWebhookUrl={handleUpdateWebhookUrl}
          onPreviewMaterial={(matId) => openMaterialViewer(matId, 'interactive')}
          onConnectCloudSync={handleConnectCloudSync}
          onInteractiveSync={handleInteractiveCloudSync}
          onForcePushCloud={handleForcePushLocalToCloud}
          onForcePullCloud={handleForcePullFromCloud}
          syncingCloud={syncingCloud}
          onLogout={() => {
            void signOutCloudAdmin();
            setCloudAdminSession(null);
            setAdminSession(null);
            setViewMode('landing');
            notify('info', 'Sesi Ditutup', 'Anda telah keluar dari Dashboard Guru / Admin.');
          }}
          onBackHome={() => setViewMode('landing')}
          onNotify={notify}
        />
      ) : (
        <div className="min-h-screen flex flex-col bg-[#FDF6E3] text-[#1B4332]">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-40 bg-[#FDF6E3]/95 backdrop-blur-md border-b border-[#1B4332]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
              {/* Zone 1: Brand Wordmark */}
              <a
                href="#beranda"
                className="font-display text-xl font-bold tracking-tight text-[#1B4332] whitespace-nowrap shrink-0 flex items-center gap-2"
              >
                <span className="w-8 h-8 rounded-lg bg-[#1B4332] text-[#F59E0B] flex items-center justify-center text-sm font-bold">
                  NQ
                </span>
                <span>NusaQuest TKA</span>
              </a>

              {/* Zone 2: 4 Concise Nav Links */}
              <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#1B4332]/80">
                <a href="#aktivitas" className="hover:text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                  Aktivitas
                </a>
                <a href="#pustaka" className="hover:text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                  Pustaka Materi
                </a>
                <a href="#jadwal" className="hover:text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                  Jadwal & Durasi
                </a>
                <a href="#untuk-guru" className="hover:text-[#1B4332] hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                  Untuk Guru
                </a>
              </nav>

              {/* Zone 3: Actions */}
              <div className="hidden sm:flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setGateOpen(true)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] transition-colors whitespace-nowrap shrink-0"
                >
                  Gerbang Ujian
                </button>
                <button
                  type="button"
                  onClick={handleAdminButtonClick}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] transition-colors whitespace-nowrap shrink-0"
                >
                  {adminButtonLabel}
                </button>
              </div>

              {/* Mobile Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                aria-label="Menu navigasi"
                className="lg:hidden p-2 rounded-lg text-[#1B4332] hover:bg-[#1B4332]/10"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="lg:hidden px-4 pb-4 pt-2 border-t border-[#1B4332]/10 bg-[#FDF6E3] space-y-2">
                <div className="flex flex-wrap gap-3 text-sm font-semibold py-1">
                  <a href="#aktivitas" onClick={() => setMobileMenuOpen(false)}>Aktivitas</a>
                  <a href="#pustaka" onClick={() => setMobileMenuOpen(false)}>Pustaka Materi</a>
                  <a href="#jadwal" onClick={() => setMobileMenuOpen(false)}>Jadwal & Durasi</a>
                  <a href="#untuk-guru" onClick={() => setMobileMenuOpen(false)}>Untuk Guru</a>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setGateOpen(true);
                    }}
                    className="flex-1 px-4 py-2.5 rounded-xl text-xs font-bold bg-[#F59E0B] text-[#1B4332]"
                  >
                    Gerbang Ujian
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleAdminButtonClick();
                    }}
                    className="flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#1B4332] text-[#FDF6E3]"
                  >
                    {adminButtonLabel}
                  </button>
                </div>
              </div>
            )}
          </header>

          <main className="flex-1">
            {/* HERO SECTION */}
            <section id="beranda" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:py-16">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
                  <p className="text-xs sm:text-sm font-semibold text-[#92400E]">
                    Portal Pembelajaran Interaktif · Ujian TKA HOTS Level C4–C6
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#1B4332] leading-[1.12] [text-wrap:balance]">
                    Jelajahi Rimba Pengetahuan, Taklukkan Kotak Prasasti TKA
                  </h1>
                  <p className="text-base sm:text-lg text-[#1B4332]/85 leading-relaxed max-w-2xl">
                    Gabungkan petualangan game platformer 2D yang ringan melintasi rimba Nusantara menghadapi monster T-Rex, Raptor, dan penjaga kuno dengan evaluasi Tes Kemampuan Akademik berbasis stimulus HOTS multi-paket yang anti-contek.
                  </p>

                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <button
                      type="button"
                      onClick={() => setGateOpen(true)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm sm:text-base shadow-sm transition-colors whitespace-nowrap"
                    >
                      <Play className="w-4 h-4 fill-current" />
                      Mulai Petualangan Ujian
                    </button>
                    <button
                      type="button"
                      onClick={() => openMaterialViewer(materials[0]?.id, 'interactive')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-[#E9F5DB] text-[#1B4332] border border-[#1B4332]/20 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
                    >
                      <BookOpen className="w-4 h-4" />
                      Baca Materi & Kisi-Kisi
                    </button>
                  </div>

                  {/* Live Status Summary Strip */}
                  <div className="pt-4 border-t border-[#1B4332]/15 grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-xs text-[#1B4332]/65">Bank Soal Siap</p>
                      <p className="font-display text-lg font-bold tabular-nums">
                        {activePackages.length} Paket Aktif
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#1B4332]/65">Durasi Pengerjaan</p>
                      <p className="font-display text-lg font-bold tabular-nums">
                        {settings.durationMinutes} Menit
                      </p>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <p className="text-xs text-[#1B4332]/65">Jadwal Akses</p>
                      <p className="font-display text-lg font-bold tabular-nums">
                        {settings.scheduleEnabled
                          ? `${settings.startTime} – ${settings.endTime}`
                          : 'Bebas (24 Jam)'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 flex items-center justify-center">
                  <Hero2DShowcase />
                </div>
              </div>
            </section>

            {/* BILAH AKTIVITAS CEPAT */}
            <section id="aktivitas" className="bg-white/70 border-y border-[#1B4332]/10 py-14">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl mb-8">
                  <p className="text-xs font-semibold text-[#D97706] mb-1">Bilah Aktivitas Cepat</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332]">
                    Alur Belajar & Evaluasi Terpadu
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  <button
                    type="button"
                    onClick={() => openMaterialViewer(materials.find((m) => m.category === 'Materi')?.id, 'interactive')}
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all"
                  >
                    <BookOpen className="w-6 h-6 text-[#1B4332] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Eksplorasi Materi</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Pelajari ringkasan bab interaktif dan dokumen sumber asli sebelum memasuki arena soal.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => openMaterialViewer(materials.find((m) => m.category === 'Kisi-Kisi')?.id, 'interactive')}
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all"
                  >
                    <Compass className="w-6 h-6 text-[#D97706] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Kisi-Kisi Ujian</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Pahami pemetaan indikator C4, C5, dan C6 untuk soal PG, PG Kompleks, serta Benar/Salah.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGlossaryOpen(true)}
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all"
                  >
                    <BookMarked className="w-6 h-6 text-[#2D6A4F] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Kartu Ringkasan</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Glosarium konsep kunci sejarah Nusantara untuk menguatkan daya ingat analisis.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setRegOpen(true)}
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all"
                  >
                    <Play className="w-6 h-6 text-[#F59E0B] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Simulasi TKA 2D</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Mulai ekspedisi platformer 2D melawan T-Rex &amp; monster rimba dengan distribusi paket anti-contek.
                    </p>
                  </button>

                  <a
                    href="#jadwal"
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all block"
                  >
                    <Clock className="w-6 h-6 text-[#1B4332] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Kontrol Waktu Ujian</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Hitung mundur aktif {settings.durationMinutes} menit dengan dukungan jendela jadwal otomatis.
                    </p>
                  </a>

                  <button
                    type="button"
                    onClick={() => setGateOpen(true)}
                    className="text-left bg-white p-6 rounded-2xl border border-[#1B4332]/15 hover:border-[#1B4332] transition-all"
                  >
                    <Target className="w-6 h-6 text-[#2D6A4F] mb-3" />
                    <h3 className="font-display text-lg font-bold mb-1">Target KKM {settings.kkm}</h3>
                    <p className="text-sm text-[#1B4332]/75 leading-relaxed">
                      Evaluasi langsung dengan pembahasan detail dan ekspor laporan hasil belajar siswa.
                    </p>
                  </button>
                </div>
              </div>
            </section>

            {/* PUSTAKA PETUALANG */}
            <section id="pustaka" className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                <div>
                  <p className="text-xs font-semibold text-[#D97706] mb-1">Pustaka Petualang</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1B4332]">
                    Materi & Kisi-Kisi Aktif
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setGlossaryOpen(true)}
                  className="text-sm font-semibold text-[#1B4332] hover:underline"
                >
                  Buka Kartu Ringkasan Konsep →
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {materials.map((mat) => (
                  <article
                    key={mat.id}
                    className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 flex flex-col justify-between gap-5"
                  >
                    <div>
                      <p className="text-xs font-semibold text-[#2D6A4F] mb-2">
                        {mat.category} · {mat.chapters.length} Bagian Interaktif
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#1B4332] mb-2">
                        {mat.title}
                      </h3>
                      <p className="text-sm text-[#1B4332]/75 leading-relaxed">{mat.description}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#1B4332]/10">
                      <button
                        type="button"
                        onClick={() => openMaterialViewer(mat.id, 'interactive')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        Mode Interaktif
                      </button>
                      <button
                        type="button"
                        onClick={() => openMaterialViewer(mat.id, 'original')}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FDF6E3] hover:bg-[#E9F5DB] text-[#1B4332] border border-[#1B4332]/20 text-xs font-bold transition-colors whitespace-nowrap"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Dokumen Asli
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* JADWAL & DURASI + KEMITRAAN PENDIDIK */}
            <section id="jadwal" className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 space-y-8">
              <div className="bg-white rounded-2xl border border-[#1B4332]/15 p-6 sm:p-8 grid md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-2">
                  <p className="text-xs font-semibold text-[#D97706]">Status Sesi Ujian Saat Ini</p>
                  <h2 className="font-display text-2xl font-bold text-[#1B4332]">
                    Jadwal & Durasi Pengerjaan
                  </h2>
                  <p className="text-sm text-[#1B4332]/80 leading-relaxed">
                    Sistem memantau waktu secara langsung. Durasi aktif saat ini adalah{' '}
                    <strong className="tabular-nums">{settings.durationMinutes} menit</strong> dengan mode akses{' '}
                    <strong className="tabular-nums">
                      {settings.scheduleEnabled
                        ? `Terjadwal (${settings.startTime} – ${settings.endTime})`
                        : 'Bebas (24 Jam)'}
                    </strong>
                    .
                  </p>
                </div>

                <div className="bg-[#FDF6E3] rounded-xl border border-[#1B4332]/15 p-5 space-y-2 text-center">
                  <p className="text-xs text-[#1B4332]/70">Waktu Sistem</p>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#1B4332]">
                    {formatClockHHMMSS(now)}
                  </p>
                  <div
                    className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                      gateOpenNow ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {gateOpenNow ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" /> Gerbang Terbuka
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" /> Gerbang Terkunci
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Kemitraan Pendidik */}
              <div
                id="untuk-guru"
                className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-3 max-w-2xl">
                  <p className="text-xs font-semibold text-[#FDE68A]">Untuk Guru & Pengelola Kurikulum</p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold">
                    Bergabung GRATIS dalam Kemitraan Pendidik NusaQuest
                  </h2>
                  <p className="text-sm sm:text-base text-[#FDF6E3]/85 leading-relaxed">
                    Kelola bank soal Excel multi-paket, analisis daya serap butir soal, batas waktu ujian otomatis, serta rekap nilai KKM 75 untuk sekolah Anda. Hubungi admin kemitraan via WhatsApp untuk mendapatkan akses akun guru gratis.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="https://wa.me/6285640748584?text=Halo%20Admin%20NusaQuest%20TKA,%20saya%20guru%20yang%20ingin%20bergabung%20dalam%20kemitraan%20pendidik%20GRATIS."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Gabung Gratis via WhatsApp (085640748584)
                  </a>
                  <button
                    type="button"
                    onClick={handleAdminButtonClick}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-[#FDF6E3] border border-white/20 font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {adminButtonLabel}
                  </button>
                </div>
              </div>
            </section>
          </main>

          <footer className="border-t border-[#1B4332]/10 py-6 text-center text-xs text-[#1B4332]/70">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Award className="w-4 h-4 text-[#D97706]" />
                NusaQuest TKA — Portal Pembelajaran & Game Ujian HOTS (C4–C6)
              </span>
              <span>Database Cloud Tersinkronisasi · KKM {settings.kkm}</span>
            </div>
          </footer>
        </div>
      )}

      {/* Modals */}
      <ExamGateModal
        isOpen={gateOpen}
        onClose={() => setGateOpen(false)}
        settings={settings}
        activePackageCount={activePackages.length}
        onChooseMaterials={() => {
          setGateOpen(false);
          openMaterialViewer(materials[0]?.id, 'interactive');
        }}
        onChooseStartExam={() => {
          setGateOpen(false);
          setRegOpen(true);
        }}
      />

      <MaterialViewerModal
        isOpen={viewerOpen}
        onClose={() => setViewerOpen(false)}
        materials={materials}
        initialMaterialId={viewerMatId}
        initialMode={viewerMode}
        onProceedToExam={() => {
          setViewerOpen(false);
          setRegOpen(true);
        }}
      />

      <GlossaryModal
        isOpen={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        cards={glossary}
      />

      <StudentRegistrationModal
        isOpen={regOpen}
        onClose={() => setRegOpen(false)}
        settings={settings}
        activePackages={activePackages}
        distributionCounter={distCounter}
        onStartGame={handleStartGame}
      />

      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        teachers={teachers}
        onLoginSuccess={(sess) => {
          const finalSession: AdminSession =
            !sess.isCloudSynced && cloudAdminSession ? cloudAdminSession : sess;
          setAdminSession(finalSession);
          setAdminLoginOpen(false);
          setViewMode('admin');
          notify('success', 'Berhasil Masuk', `Selamat datang, ${finalSession.fullName}.`);
        }}
      />
    </>
  );
}
