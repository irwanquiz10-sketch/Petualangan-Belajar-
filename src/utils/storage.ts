import {
  DEFAULT_EXAM_SETTINGS,
  SEED_GLOSSARY,
  SEED_MATERIALS,
  SEED_PACKAGES,
} from '../data/seedData';
import {
  ExamPackage,
  ExamSettings,
  GlossaryCard,
  StudentResult,
  StudyMaterial,
  TeacherAccount,
} from '../types/nusaquest';
import { sha256Hex } from './helpers';

const KEYS = {
  PACKAGES: 'nusaquest_packages_v1',
  MATERIALS: 'nusaquest_materials_v1',
  GLOSSARY: 'nusaquest_glossary_v1',
  SETTINGS: 'nusaquest_settings_v1',
  RESULTS: 'nusaquest_results_v1',
  TEACHERS: 'nusaquest_teachers_v1',
  WEBHOOK: 'nusaquest_webhook_v1',
  DIST_COUNTER: 'nusaquest_dist_counter_v1',
};

const SUPER_ADMIN_USERNAME = 'admin';
const SUPER_ADMIN_PASSWORD_HASH =
  'e1a172504500de59e3a872e4df6ff565245ebc011f81a262b7db88c3274e6cd6';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadPackages(): ExamPackage[] {
  const data = readJson<ExamPackage[] | null>(KEYS.PACKAGES, null);
  if (!data || !Array.isArray(data) || data.length === 0) {
    writeJson(KEYS.PACKAGES, SEED_PACKAGES);
    return SEED_PACKAGES;
  }
  return data;
}

export function savePackages(packages: ExamPackage[]): void {
  writeJson(KEYS.PACKAGES, packages);
}

export function loadMaterials(): StudyMaterial[] {
  const data = readJson<StudyMaterial[] | null>(KEYS.MATERIALS, null);
  if (!data || !Array.isArray(data) || data.length === 0) {
    writeJson(KEYS.MATERIALS, SEED_MATERIALS);
    return SEED_MATERIALS;
  }
  return data;
}

export function saveMaterials(materials: StudyMaterial[]): void {
  writeJson(KEYS.MATERIALS, materials);
}

export function loadGlossary(): GlossaryCard[] {
  const data = readJson<GlossaryCard[] | null>(KEYS.GLOSSARY, null);
  if (!data || !Array.isArray(data) || data.length === 0) {
    writeJson(KEYS.GLOSSARY, SEED_GLOSSARY);
    return SEED_GLOSSARY;
  }
  return data;
}

export function loadExamSettings(): ExamSettings {
  const data = readJson<Partial<ExamSettings> | null>(KEYS.SETTINGS, null);
  if (!data) {
    writeJson(KEYS.SETTINGS, DEFAULT_EXAM_SETTINGS);
    return DEFAULT_EXAM_SETTINGS;
  }
  return { ...DEFAULT_EXAM_SETTINGS, ...data };
}

export function saveExamSettings(settings: ExamSettings): void {
  writeJson(KEYS.SETTINGS, settings);
}

export function loadResults(): StudentResult[] {
  const data = readJson<StudentResult[]>(KEYS.RESULTS, []);
  return Array.isArray(data) ? data : [];
}

export function saveResults(results: StudentResult[]): void {
  writeJson(KEYS.RESULTS, results);
}

export function loadTeachers(): TeacherAccount[] {
  const data = readJson<TeacherAccount[]>(KEYS.TEACHERS, []);
  return Array.isArray(data) ? data : [];
}

export function saveTeachers(teachers: TeacherAccount[]): void {
  writeJson(KEYS.TEACHERS, teachers);
}

export function loadWebhookUrl(): string {
  try {
    return localStorage.getItem(KEYS.WEBHOOK) || '';
  } catch {
    return '';
  }
}

export function saveWebhookUrl(url: string): void {
  try {
    localStorage.setItem(KEYS.WEBHOOK, url);
  } catch {
    // ignore
  }
}

export function getDistributionCounter(): number {
  try {
    const raw = localStorage.getItem(KEYS.DIST_COUNTER);
    return raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
  } catch {
    return 0;
  }
}

export function incrementDistributionCounter(): number {
  const next = getDistributionCounter() + 1;
  try {
    localStorage.setItem(KEYS.DIST_COUNTER, String(next));
  } catch {
    // ignore
  }
  return next;
}

export function assignPackageForStudent(
  absen: string,
  activePackages: ExamPackage[],
  counterOverride?: number
): ExamPackage | null {
  if (activePackages.length === 0) return null;
  const digits = absen.replace(/\D/g, '');
  const numericAbsen = digits ? parseInt(digits, 10) : absen.length;
  const counter = typeof counterOverride === 'number' ? counterOverride : getDistributionCounter();
  const idx = Math.abs(numericAbsen + counter) % activePackages.length;
  return activePackages[idx];
}

export async function verifyAdminCredentials(
  username: string,
  password: string,
  teachers: TeacherAccount[]
): Promise<{ ok: true; role: 'superadmin' | 'teacher'; username: string; fullName: string } | { ok: false }> {
  const cleanUser = username.trim().toLowerCase();
  const passHash = await sha256Hex(password);

  if (cleanUser === SUPER_ADMIN_USERNAME && passHash === SUPER_ADMIN_PASSWORD_HASH) {
    return {
      ok: true,
      role: 'superadmin',
      username: SUPER_ADMIN_USERNAME,
      fullName: 'Super Admin Utama',
    };
  }

  const matchedTeacher = teachers.find(
    (t) => t.username.trim().toLowerCase() === cleanUser && t.passwordHash === passHash
  );
  if (matchedTeacher) {
    return {
      ok: true,
      role: 'teacher',
      username: matchedTeacher.username,
      fullName: matchedTeacher.fullName,
    };
  }

  return { ok: false };
}
