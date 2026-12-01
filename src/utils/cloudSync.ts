import { signInWithPopup, signOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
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

export const SUPER_ADMIN_EMAIL = 'irwanquiz10@gmail.com';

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
  ({ ok: true } & AdminSession) | { ok: false; message: string }
> {
  try {
    const cred = await signInWithPopup(auth, googleProvider);
    const verified = await verifyGoogleAdminUser(cred.user);
    if (!verified.ok) {
      await signOut(auth);
      return {
        ok: false,
        message:
          'Email Google Anda belum terdaftar sebagai Guru/Admin di database cloud. Hubungi Super Admin untuk mendaftarkan email Anda.',
      };
    }
    return verified;
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
      return { ok: false, message: 'Login Google dibatalkan.' };
    }
    return {
      ok: false,
      message: 'Gagal masuk dengan Google. Pastikan pop-up diizinkan di browser Anda.',
    };
  }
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
    const pkgSnap = await getDocs(collection(db, 'packages'));
    if (pkgSnap.empty && localSnapshot.packages.length > 0) {
      const batch = writeBatch(db);
      for (const pkg of localSnapshot.packages) {
        batch.set(doc(db, 'packages', pkg.id), stripUndefined(pkg));
      }
      await batch.commit();
    }

    const matSnap = await getDocs(collection(db, 'materials'));
    if (matSnap.empty && localSnapshot.materials.length > 0) {
      const batch = writeBatch(db);
      for (const mat of localSnapshot.materials) {
        batch.set(doc(db, 'materials', mat.id), stripUndefined(mat));
      }
      await batch.commit();
    }

    const settingsSnap = await getDoc(doc(db, 'appConfig', 'examSettings'));
    if (!settingsSnap.exists()) {
      await setDoc(doc(db, 'appConfig', 'examSettings'), stripUndefined(localSnapshot.settings));
    }

    const counterSnap = await getDoc(doc(db, 'appConfig', 'distCounter'));
    if (!counterSnap.exists()) {
      await setDoc(doc(db, 'appConfig', 'distCounter'), {
        counter: Math.max(0, Math.floor(localSnapshot.distCounter || 0)),
      });
    }

    const resSnap = await getDocs(collection(db, 'results'));
    if (resSnap.empty && localSnapshot.results.length > 0) {
      const batch = writeBatch(db);
      for (const res of localSnapshot.results) {
        batch.set(doc(db, 'results', res.id), stripUndefined(res));
      }
      await batch.commit();
    }

    if (isSuperAdmin) {
      const adminSetSnap = await getDoc(doc(db, 'appConfig', 'adminSettings'));
      if (!adminSetSnap.exists()) {
        await setDoc(doc(db, 'appConfig', 'adminSettings'), {
          webhookUrl: localSnapshot.webhookUrl || '',
        });
      }

      const tchSnap = await getDocs(collection(db, 'teachers'));
      if (tchSnap.empty && localSnapshot.teachers.length > 0) {
        const batch = writeBatch(db);
        for (const t of localSnapshot.teachers) {
          batch.set(doc(db, 'teachers', t.id), stripUndefined(t));
          if (t.email && t.email.includes('@')) {
            const emailLower = t.email.trim().toLowerCase();
            batch.set(doc(db, 'authorizedEmails', emailLower), {
              email: emailLower,
              teacherId: t.id,
              fullName: t.fullName,
              createdAt: t.createdAt,
            });
          }
        }
        await batch.commit();
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'initialSeed');
  }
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
    const nextIds = new Set(nextPackages.map((p) => p.id));
    for (const oldPkg of prevPackages) {
      if (!nextIds.has(oldPkg.id)) {
        await deleteDoc(doc(db, path, oldPkg.id));
      }
    }
    for (const pkg of nextPackages) {
      await setDoc(doc(db, path, pkg.id), stripUndefined(pkg));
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
    const nextIds = new Set(nextMaterials.map((m) => m.id));
    for (const oldMat of prevMaterials) {
      if (!nextIds.has(oldMat.id)) {
        await deleteDoc(doc(db, path, oldMat.id));
      }
    }
    for (const mat of nextMaterials) {
      await setDoc(doc(db, path, mat.id), stripUndefined(mat));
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
    await setDoc(doc(db, 'appConfig', 'adminSettings'), { webhookUrl });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function submitStudentResultToCloud(result: StudentResult): Promise<void> {
  const path = `results/${result.id}`;
  try {
    await setDoc(doc(db, 'results', result.id), stripUndefined(result));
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
        await setDoc(doc(db, path, res.id), stripUndefined(res));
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
    for (const oldT of prevTeachers) {
      if (!nextIds.has(oldT.id)) {
        await deleteDoc(doc(db, path, oldT.id));
        if (oldT.email && oldT.email.includes('@')) {
          await deleteDoc(doc(db, 'authorizedEmails', oldT.email.trim().toLowerCase()));
        }
      }
    }
    for (const t of nextTeachers) {
      await setDoc(doc(db, path, t.id), stripUndefined(t));
      if (t.email && t.email.includes('@')) {
        const emailLower = t.email.trim().toLowerCase();
        await setDoc(doc(db, 'authorizedEmails', emailLower), {
          email: emailLower,
          teacherId: t.id,
          fullName: t.fullName,
          createdAt: t.createdAt,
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
