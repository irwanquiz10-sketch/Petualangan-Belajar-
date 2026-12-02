import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getDocsFromServer,
  onSnapshot,
  query,
  runTransaction,
  setDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  AdminSession,
  ExamPackage,
  ExamSettings,
  StudentResult,
  StudyMaterial,
  TeacherAccount,
} from '../types/nusaquest';
import { sha256Hex } from './helpers';
import { verifyAdminCredentials } from './storage';

export const SUPER_ADMIN_EMAIL = 'irwanquiz10@gmail.com';

export function toTeacherAuthKey(username: string): string {
  const normalized = username
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '_')
    .slice(0, 80);
  return normalized || 'unknown_teacher';
}

function buildTeacherAuthPayload(teacher: TeacherAccount) {
  const authKey = toTeacherAuthKey(teacher.username);
  return {
    authKey,
    teacherId: teacher.id,
    username: teacher.username.trim().slice(0, 80),
    fullName: teacher.fullName.trim().slice(0, 140),
    passwordHash: teacher.passwordHash,
  };
}

export function stripUndefined<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (input !== null && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return input;
}

function sanitizePackageForCloud(pkg: ExamPackage): ExamPackage {
  return stripUndefined({
    id: pkg.id.slice(0, 128),
    name: pkg.name.slice(0, 200) || 'Paket Soal',
    code: pkg.code.slice(0, 64) || 'PKT',
    description: (pkg.description || '').slice(0, 1000),
    active: Boolean(pkg.active),
    questions: (pkg.questions || []).slice(0, 150),
  });
}

function sanitizeMaterialForCloud(mat: StudyMaterial): StudyMaterial {
  const cleaned: StudyMaterial = {
    id: mat.id.slice(0, 128),
    title: mat.title.slice(0, 240) || 'Materi Pembelajaran',
    category: mat.category === 'Kisi-Kisi' ? 'Kisi-Kisi' : 'Materi',
    description: (mat.description || '').slice(0, 1000),
    documentType: mat.documentType,
    chapters: (mat.chapters || []).slice(0, 100),
    createdAt: (mat.createdAt || new Date().toISOString()).slice(0, 64),
  };
  if (typeof mat.documentUrl === 'string' && mat.documentUrl.length > 0) {
    cleaned.documentUrl = mat.documentUrl.slice(0, 700000);
  }
  if (typeof mat.htmlContent === 'string' && mat.htmlContent.length > 0) {
    cleaned.htmlContent = mat.htmlContent.slice(0, 150000);
  }
  return stripUndefined(cleaned);
}

const VALID_CHARACTERS = new Set(['penjelajah', 'ksatria', 'navigator', 'cendekia']);

function sanitizeResultForCloud(res: StudentResult): StudentResult {
  const safeCharacter = VALID_CHARACTERS.has(res.character) ? res.character : 'penjelajah';
  const safeId = (res.id || `res-${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 128);
  return stripUndefined({
    id: safeId,
    studentName: (res.studentName || 'Siswa').slice(0, 120),
    className: (res.className || '-').slice(0, 60),
    absen: (res.absen || '-').slice(0, 60),
    character: safeCharacter,
    packageId: (res.packageId || 'pkg').slice(0, 128),
    packageName: (res.packageName || 'Paket Ujian').slice(0, 200),
    score: Math.max(0, Math.min(100, Number(res.score) || 0)),
    correctCount: Math.max(0, Math.min(300, Number(res.correctCount) || 0)),
    wrongCount: Math.max(0, Math.min(300, Number(res.wrongCount) || 0)),
    totalQuestions: Math.max(0, Math.min(300, Number(res.totalQuestions) || 0)),
    durationSeconds: Math.max(0, Math.min(86400, Number(res.durationSeconds) || 0)),
    status: res.status === 'TUNTAS' ? 'TUNTAS' : 'REMEDIAL',
    completedAt: (res.completedAt || new Date().toISOString()).slice(0, 64),
    answers: (res.answers || []).slice(0, 300),
  });
}

function sanitizeTeacherForCloud(teacher: TeacherAccount): TeacherAccount {
  const cleaned: TeacherAccount = {
    id: teacher.id.slice(0, 128),
    username: teacher.username.trim().slice(0, 80),
    fullName: teacher.fullName.trim().slice(0, 140),
    school: (teacher.school || '').slice(0, 160),
    passwordHash: teacher.passwordHash.slice(0, 128),
    createdAt: (teacher.createdAt || new Date().toISOString()).slice(0, 64),
  };
  if (typeof teacher.email === 'string' && teacher.email.trim().length > 0) {
    cleaned.email = teacher.email.trim().toLowerCase().slice(0, 160);
  }
  return stripUndefined(cleaned);
}

export async function verifyGoogleAdminUser(
  user: User | null
): Promise<({ ok: true } & AdminSession) | { ok: false }> {
  if (!user || !user.email || !user.emailVerified) {
    return { ok: false };
  }
  const emailLower = user.email.trim().toLowerCase();

  if (emailLower === SUPER_ADMIN_EMAIL) {
    return {
      ok: true,
      role: 'superadmin',
      username: emailLower,
      fullName: user.displayName || 'Super Admin Utama',
      email: emailLower,
      isCloudSynced: true,
    };
  }

  try {
    const emailDoc = await getDoc(doc(db, 'authorizedEmails', emailLower));
    if (emailDoc.exists()) {
      const data = emailDoc.data() as { fullName?: string };
      return {
        ok: true,
        role: 'teacher',
        username: emailLower,
        fullName: data.fullName || user.displayName || 'Admin Guru',
        email: emailLower,
        isCloudSynced: true,
      };
    }

    const adminDoc = await getDoc(doc(db, 'admins', user.uid));
    if (adminDoc.exists()) {
      const data = adminDoc.data() as { role?: 'superadmin' | 'teacher' };
      return {
        ok: true,
        role: data.role === 'superadmin' ? 'superadmin' : 'teacher',
        username: emailLower,
        fullName: user.displayName || 'Admin Guru',
        email: emailLower,
        isCloudSynced: true,
      };
    }
  } catch {
    return { ok: false };
  }

  return { ok: false };
}

export async function signInWithGoogleAdmin(): Promise<
  ({ ok: true } & AdminSession) | { ok: false; message: string; code?: string }
> {
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    const verified = await verifyGoogleAdminUser(cred.user);
    if (!verified.ok) {
      await signOut(auth);
      return {
        ok: false,
        code: 'auth/email-not-authorized',
        message:
          'Email Google Anda belum terdaftar sebagai Guru/Admin di database cloud. Hubungi Super Admin untuk mendaftarkan email Google Anda di menu Akun & Webhook.',
      };
    }
    return verified;
  } catch (err) {
    const code = (err as { code?: string })?.code || '';
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '';

    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return {
        ok: false,
        code,
        message: 'Jendela login Google ditutup sebelum selesai. Silakan coba lagi.',
      };
    }
    if (code === 'auth/popup-blocked') {
      return {
        ok: false,
        code,
        message:
          'Pop-up login Google diblokir oleh browser atau frame pratinjau. Izinkan pop-up atau buka halaman ini di tab baru lalu coba lagi.',
      };
    }
    if (code === 'auth/unauthorized-domain') {
      return {
        ok: false,
        code,
        message: `Domain ${hostname || 'ini'} belum terdaftar di Firebase Auth Authorized Domains. Buka aplikasi lewat tab baru atau tambahkan domain ke Firebase Console.`,
      };
    }
    if (code === 'auth/operation-not-allowed') {
      return {
        ok: false,
        code,
        message: 'Metode login Google belum diaktifkan di proyek Firebase Authentication.',
      };
    }
    if (code === 'auth/network-request-failed') {
      return {
        ok: false,
        code,
        message: 'Koneksi jaringan terganggu saat menghubungi layanan Google. Periksa internet Anda dan coba lagi.',
      };
    }
    if (code === 'auth/internal-error' || code === 'auth/web-storage-unsupported') {
      return {
        ok: false,
        code,
        message:
          'Browser membatasi penyimpanan sesi login di dalam pratinjau. Buka halaman ini di tab baru untuk masuk dengan Google.',
      };
    }
    return {
      ok: false,
      code: code || 'auth/unknown',
      message: `Gagal masuk dengan Google${code ? ` (${code})` : ''}. Pastikan pop-up diizinkan atau buka halaman ini di tab baru.`,
    };
  }
}

export async function verifyAdminCredentialsWithCloud(
  username: string,
  password: string,
  localTeachers: TeacherAccount[]
): Promise<{ ok: true; role: 'superadmin' | 'teacher'; username: string; fullName: string } | { ok: false }> {
  const localMatch = await verifyAdminCredentials(username, password, localTeachers);
  if (localMatch.ok) {
    return localMatch;
  }

  const cleanUser = username.trim().toLowerCase();
  if (!cleanUser || cleanUser === 'admin') {
    return { ok: false };
  }

  try {
    const authKey = toTeacherAuthKey(cleanUser);
    const snap = await getDoc(doc(db, 'teacherAuth', authKey));
    if (!snap.exists()) {
      return { ok: false };
    }
    const data = snap.data() as {
      username?: string;
      fullName?: string;
      passwordHash?: string;
    };
    const passHash = await sha256Hex(password);
    if (
      typeof data.passwordHash === 'string' &&
      data.passwordHash === passHash &&
      typeof data.username === 'string'
    ) {
      return {
        ok: true,
        role: 'teacher',
        username: data.username,
        fullName: data.fullName || data.username,
      };
    }
  } catch {
    return { ok: false };
  }

  return { ok: false };
}

export async function signOutCloudAdmin(): Promise<void> {
  try {
    await signOut(auth);
  } catch {
    // ignore
  }
}

export interface LocalSeedSnapshot {
  packages: ExamPackage[];
  materials: StudyMaterial[];
  settings: ExamSettings;
  results: StudentResult[];
  teachers: TeacherAccount[];
  webhookUrl: string;
  distCounter: number;
}

export async function ensureInitialCloudSeed(
  isSuperAdmin: boolean,
  localSnapshot: LocalSeedSnapshot
): Promise<void> {
  try {
    const pkgSnap = await getDocsFromServer(collection(db, 'packages'));
    if (pkgSnap.empty && localSnapshot.packages.length > 0) {
      const batch = writeBatch(db);
      for (const pkg of localSnapshot.packages) {
        batch.set(doc(db, 'packages', pkg.id), sanitizePackageForCloud(pkg));
      }
      await batch.commit();
    }

    const matSnap = await getDocsFromServer(collection(db, 'materials'));
    if (matSnap.empty && localSnapshot.materials.length > 0) {
      const batch = writeBatch(db);
      for (const mat of localSnapshot.materials) {
        batch.set(doc(db, 'materials', mat.id), sanitizeMaterialForCloud(mat));
      }
      await batch.commit();
    }

    const settingsSnap = await getDocFromServer(doc(db, 'appConfig', 'examSettings'));
    if (!settingsSnap.exists()) {
      await setDoc(doc(db, 'appConfig', 'examSettings'), stripUndefined(localSnapshot.settings));
    }

    const counterSnap = await getDocFromServer(doc(db, 'appConfig', 'distCounter'));
    if (!counterSnap.exists()) {
      await setDoc(doc(db, 'appConfig', 'distCounter'), {
        counter: Math.max(0, Math.floor(localSnapshot.distCounter || 0)),
      });
    }

    const resSnap = await getDocsFromServer(collection(db, 'results'));
    const cloudResultIds = new Set(resSnap.docs.map((d) => d.id));
    const missingLocalResults = localSnapshot.results.filter((r) => !cloudResultIds.has(r.id));
    if (missingLocalResults.length > 0) {
      const batch = writeBatch(db);
      for (const res of missingLocalResults) {
        batch.set(doc(db, 'results', res.id), sanitizeResultForCloud(res));
      }
      await batch.commit();
    }

    if (isSuperAdmin) {
      const adminSetSnap = await getDocFromServer(doc(db, 'appConfig', 'adminSettings'));
      if (!adminSetSnap.exists()) {
        await setDoc(doc(db, 'appConfig', 'adminSettings'), {
          webhookUrl: (localSnapshot.webhookUrl || '').slice(0, 2000),
        });
      }

      const tchSnap = await getDocsFromServer(collection(db, 'teachers'));
      const cloudTeacherIds = new Set(tchSnap.docs.map((d) => d.id));
      const missingLocalTeachers = localSnapshot.teachers.filter((t) => !cloudTeacherIds.has(t.id));

      if (missingLocalTeachers.length > 0) {
        const batch = writeBatch(db);
        for (const t of missingLocalTeachers) {
          const cleanTeacher = sanitizeTeacherForCloud(t);
          batch.set(doc(db, 'teachers', cleanTeacher.id), cleanTeacher);
          const authPayload = buildTeacherAuthPayload(cleanTeacher);
          batch.set(doc(db, 'teacherAuth', authPayload.authKey), authPayload);
          if (cleanTeacher.email && cleanTeacher.email.includes('@')) {
            batch.set(doc(db, 'authorizedEmails', cleanTeacher.email), {
              email: cleanTeacher.email,
              teacherId: cleanTeacher.id,
              fullName: cleanTeacher.fullName,
              createdAt: cleanTeacher.createdAt,
            });
          }
        }
        await batch.commit();
      }

      // Backfill teacherAuth docs for existing cloud teachers if absent
      for (const existingDoc of tchSnap.docs) {
        const existingTeacher = existingDoc.data() as TeacherAccount;
        const authPayload = buildTeacherAuthPayload(existingTeacher);
        const authRef = doc(db, 'teacherAuth', authPayload.authKey);
        const authSnap = await getDoc(authRef);
        if (!authSnap.exists()) {
          await setDoc(authRef, authPayload);
        }
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'initialSeed');
  }
}

export async function forcePushLocalSnapshotToCloud(
  localSnapshot: LocalSeedSnapshot
): Promise<void> {
  try {
    const pkgSnap = await getDocsFromServer(collection(db, 'packages'));
    const nextPkgIds = new Set(localSnapshot.packages.map((p) => p.id));
    for (const d of pkgSnap.docs) {
      if (!nextPkgIds.has(d.id)) {
        await deleteDoc(d.ref);
      }
    }
    for (const pkg of localSnapshot.packages) {
      await setDoc(doc(db, 'packages', pkg.id), sanitizePackageForCloud(pkg));
    }

    const matSnap = await getDocsFromServer(collection(db, 'materials'));
    const nextMatIds = new Set(localSnapshot.materials.map((m) => m.id));
    for (const d of matSnap.docs) {
      if (!nextMatIds.has(d.id)) {
        await deleteDoc(d.ref);
      }
    }
    for (const mat of localSnapshot.materials) {
      await setDoc(doc(db, 'materials', mat.id), sanitizeMaterialForCloud(mat));
    }

    await setDoc(doc(db, 'appConfig', 'examSettings'), stripUndefined(localSnapshot.settings));
    await setDoc(doc(db, 'appConfig', 'adminSettings'), {
      webhookUrl: (localSnapshot.webhookUrl || '').slice(0, 2000),
    });

    for (const res of localSnapshot.results) {
      await setDoc(doc(db, 'results', res.id), sanitizeResultForCloud(res));
    }

    const tchSnap = await getDocsFromServer(collection(db, 'teachers'));
    const prevTeachers = tchSnap.docs.map((d) => d.data() as TeacherAccount);
    await syncTeachersToCloud(prevTeachers, localSnapshot.teachers);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'forcePushAll');
  }
}

export interface PulledCloudSnapshot {
  packages?: ExamPackage[];
  materials?: StudyMaterial[];
  settings?: ExamSettings;
  results?: StudentResult[];
  teachers?: TeacherAccount[];
  webhookUrl?: string;
}

export async function forcePullCloudSnapshot(
  isCloudAdmin: boolean,
  isSuperAdmin: boolean
): Promise<PulledCloudSnapshot> {
  const out: PulledCloudSnapshot = {};
  try {
    const pkgQuery = isCloudAdmin
      ? collection(db, 'packages')
      : query(collection(db, 'packages'), where('active', '==', true));
    const pkgSnap = await getDocsFromServer(pkgQuery);
    const pkgItems = pkgSnap.docs.map((d) => d.data() as ExamPackage);
    pkgItems.sort((a, b) => a.code.localeCompare(b.code));
    out.packages = pkgItems;

    const matQuery = isCloudAdmin
      ? collection(db, 'materials')
      : query(collection(db, 'materials'), where('category', 'in', ['Materi', 'Kisi-Kisi']));
    const matSnap = await getDocsFromServer(matQuery);
    const matItems = matSnap.docs.map((d) => d.data() as StudyMaterial);
    matItems.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
    out.materials = matItems;

    const settingsSnap = await getDocFromServer(doc(db, 'appConfig', 'examSettings'));
    if (settingsSnap.exists()) {
      out.settings = settingsSnap.data() as ExamSettings;
    }

    if (isCloudAdmin) {
      const resSnap = await getDocsFromServer(collection(db, 'results'));
      const resItems = resSnap.docs.map((d) => d.data() as StudentResult);
      resItems.sort((a, b) => (b.completedAt > a.completedAt ? 1 : -1));
      out.results = resItems;
    }

    if (isSuperAdmin) {
      const tchSnap = await getDocsFromServer(collection(db, 'teachers'));
      const tchItems = tchSnap.docs.map((d) => d.data() as TeacherAccount);
      tchItems.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
      out.teachers = tchItems;

      const adminSetSnap = await getDocFromServer(doc(db, 'appConfig', 'adminSettings'));
      if (adminSetSnap.exists()) {
        out.webhookUrl = String((adminSetSnap.data() as { webhookUrl?: string }).webhookUrl || '');
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'forcePullAll');
  }
  return out;
}

export function subscribePackages(
  isCloudAdmin: boolean,
  onData: (packages: ExamPackage[], isEmptyInCloud: boolean) => void
): () => void {
  const path = 'packages';
  const ref = isCloudAdmin
    ? collection(db, path)
    : query(collection(db, path), where('active', '==', true));

  return onSnapshot(
    ref,
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as ExamPackage);
      items.sort((a, b) => a.code.localeCompare(b.code));
      onData(items, snapshot.empty);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeMaterials(
  isCloudAdmin: boolean,
  onData: (materials: StudyMaterial[], isEmptyInCloud: boolean) => void
): () => void {
  const path = 'materials';
  const ref = isCloudAdmin
    ? collection(db, path)
    : query(collection(db, path), where('category', 'in', ['Materi', 'Kisi-Kisi']));

  return onSnapshot(
    ref,
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as StudyMaterial);
      items.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
      onData(items, snapshot.empty);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeExamSettings(
  onData: (settings: ExamSettings | null) => void
): () => void {
  const path = 'appConfig/examSettings';
  return onSnapshot(
    doc(db, 'appConfig', 'examSettings'),
    (snap) => {
      onData(snap.exists() ? (snap.data() as ExamSettings) : null);
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeDistCounter(onData: (counter: number) => void): () => void {
  const path = 'appConfig/distCounter';
  return onSnapshot(
    doc(db, 'appConfig', 'distCounter'),
    (snap) => {
      if (snap.exists()) {
        const val = (snap.data() as { counter?: number }).counter;
        if (typeof val === 'number') onData(val);
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeResults(onData: (results: StudentResult[]) => void): () => void {
  const path = 'results';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as StudentResult);
      items.sort((a, b) => (b.completedAt > a.completedAt ? 1 : -1));
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export function subscribeAdminSettings(onData: (webhookUrl: string) => void): () => void {
  const path = 'appConfig/adminSettings';
  return onSnapshot(
    doc(db, 'appConfig', 'adminSettings'),
    (snap) => {
      if (snap.exists()) {
        onData(String((snap.data() as { webhookUrl?: string }).webhookUrl || ''));
      }
    },
    (error) => {
      handleFirestoreError(error, OperationType.GET, path);
    }
  );
}

export function subscribeTeachers(onData: (teachers: TeacherAccount[]) => void): () => void {
  const path = 'teachers';
  return onSnapshot(
    collection(db, path),
    (snapshot) => {
      const items = snapshot.docs.map((d) => d.data() as TeacherAccount);
      items.sort((a, b) => (a.createdAt < b.createdAt ? -1 : 1));
      onData(items);
    },
    (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    }
  );
}

export async function syncPackagesToCloud(
  prevPackages: ExamPackage[],
  nextPackages: ExamPackage[]
): Promise<void> {
  const path = 'packages';
  try {
    const prevMap = new Map(prevPackages.map((p) => [p.id, p]));
    const nextIds = new Set(nextPackages.map((p) => p.id));
    for (const oldPkg of prevPackages) {
      if (!nextIds.has(oldPkg.id)) {
        await deleteDoc(doc(db, path, oldPkg.id));
      }
    }
    for (const pkg of nextPackages) {
      const prev = prevMap.get(pkg.id);
      if (!prev || JSON.stringify(prev) !== JSON.stringify(pkg)) {
        await setDoc(doc(db, path, pkg.id), sanitizePackageForCloud(pkg));
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function syncMaterialsToCloud(
  prevMaterials: StudyMaterial[],
  nextMaterials: StudyMaterial[]
): Promise<void> {
  const path = 'materials';
  try {
    const prevMap = new Map(prevMaterials.map((m) => [m.id, m]));
    const nextIds = new Set(nextMaterials.map((m) => m.id));
    for (const oldMat of prevMaterials) {
      if (!nextIds.has(oldMat.id)) {
        await deleteDoc(doc(db, path, oldMat.id));
      }
    }
    for (const mat of nextMaterials) {
      const prev = prevMap.get(mat.id);
      if (!prev || JSON.stringify(prev) !== JSON.stringify(mat)) {
        await setDoc(doc(db, path, mat.id), sanitizeMaterialForCloud(mat));
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveExamSettingsToCloud(settings: ExamSettings): Promise<void> {
  const path = 'appConfig/examSettings';
  try {
    await setDoc(doc(db, 'appConfig', 'examSettings'), stripUndefined(settings));
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveWebhookUrlToCloud(webhookUrl: string): Promise<void> {
  const path = 'appConfig/adminSettings';
  try {
    await setDoc(doc(db, 'appConfig', 'adminSettings'), { webhookUrl: webhookUrl.slice(0, 2000) });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitStudentResultToCloud(result: StudentResult): Promise<void> {
  const path = `results/${result.id}`;
  try {
    await setDoc(doc(db, 'results', result.id), sanitizeResultForCloud(result));
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function syncResultsToCloud(
  prevResults: StudentResult[],
  nextResults: StudentResult[]
): Promise<void> {
  const path = 'results';
  try {
    const prevMap = new Map(prevResults.map((r) => [r.id, r]));
    const nextIds = new Set(nextResults.map((r) => r.id));

    for (const oldRes of prevResults) {
      if (!nextIds.has(oldRes.id)) {
        await deleteDoc(doc(db, path, oldRes.id));
      }
    }
    for (const res of nextResults) {
      const prev = prevMap.get(res.id);
      if (!prev || JSON.stringify(prev) !== JSON.stringify(res)) {
        await setDoc(doc(db, path, res.id), sanitizeResultForCloud(res));
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function clearResultsInCloud(currentResults: StudentResult[]): Promise<void> {
  const path = 'results';
  try {
    const snap = await getDocs(collection(db, path));
    const batch = writeBatch(db);
    snap.docs.forEach((d) => batch.delete(d.ref));
    currentResults.forEach((r) => batch.delete(doc(db, path, r.id)));
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function syncTeachersToCloud(
  prevTeachers: TeacherAccount[],
  nextTeachers: TeacherAccount[]
): Promise<void> {
  const path = 'teachers';
  try {
    const nextIds = new Set(nextTeachers.map((t) => t.id));
    const nextAuthKeys = new Set(nextTeachers.map((t) => toTeacherAuthKey(t.username)));

    for (const oldT of prevTeachers) {
      const oldAuthKey = toTeacherAuthKey(oldT.username);
      if (!nextIds.has(oldT.id)) {
        await deleteDoc(doc(db, path, oldT.id));
        if (oldT.email && oldT.email.includes('@')) {
          await deleteDoc(doc(db, 'authorizedEmails', oldT.email.trim().toLowerCase()));
        }
      }
      if (!nextAuthKeys.has(oldAuthKey)) {
        await deleteDoc(doc(db, 'teacherAuth', oldAuthKey));
      }
    }

    for (const t of nextTeachers) {
      const cleanTeacher = sanitizeTeacherForCloud(t);
      await setDoc(doc(db, path, cleanTeacher.id), cleanTeacher);
      const authPayload = buildTeacherAuthPayload(cleanTeacher);
      await setDoc(doc(db, 'teacherAuth', authPayload.authKey), authPayload);
      if (cleanTeacher.email && cleanTeacher.email.includes('@')) {
        await setDoc(doc(db, 'authorizedEmails', cleanTeacher.email), {
          email: cleanTeacher.email,
          teacherId: cleanTeacher.id,
          fullName: cleanTeacher.fullName,
          createdAt: cleanTeacher.createdAt,
        });
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function incrementDistCounterInCloud(): Promise<number | null> {
  const path = 'appConfig/distCounter';
  const ref = doc(db, 'appConfig', 'distCounter');
  try {
    const nextVal = await runTransaction(db, async (tx) => {
      const snap = await tx.get(ref);
      const current = snap.exists() ? Number((snap.data() as { counter?: number }).counter || 0) : 0;
      const next = current + 1;
      tx.set(ref, { counter: next });
      return next;
    });
    return nextVal;
  } catch {
    return null;
  }
}
