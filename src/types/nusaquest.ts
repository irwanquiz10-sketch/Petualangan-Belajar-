export type QuestionType = 'PG' | 'PGK' | 'BS';
export type CognitiveLevel = 'C4' | 'C5' | 'C6';
export type CharacterId = 'penjelajah' | 'ksatria' | 'navigator' | 'cendekia';

export interface BsStatement {
  text: string;
  isTrue: boolean;
}

export interface TkaQuestion {
  id: string;
  type: QuestionType;
  isAnalyticalEssay?: boolean;
  cognitiveLevel: CognitiveLevel;
  topic: string;
  stimulus: string;
  question: string;
  options: string[];
  correctIndices: number[]; // For PG: [idx], PGK: [idx1, idx2...], simple BS: [0] (Benar) or [1] (Salah)
  bsStatements?: BsStatement[]; // For multi-statement Benar/Salah (3 statements per question)
  explanation: string;
}

export interface ExamPackage {
  id: string;
  name: string;
  code: string;
  description: string;
  active: boolean;
  questions: TkaQuestion[];
}

export interface InteractiveChapter {
  id: string;
  title: string;
  summary: string;
  keyPoints: string[];
}

export interface StudyMaterial {
  id: string;
  title: string;
  category: 'Materi' | 'Kisi-Kisi';
  description: string;
  documentType: 'gdrive' | 'pdf' | 'image' | 'html';
  documentUrl?: string;
  htmlContent?: string;
  chapters: InteractiveChapter[];
  createdAt: string;
}

export interface GlossaryCard {
  id: string;
  term: string;
  era: string;
  summary: string;
  significance: string;
}

export interface ExamSettings {
  durationMinutes: number; // 1 - 300
  scheduleEnabled: boolean;
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
  hardCutoff: boolean;
  shuffleOptions: boolean;
  questionsPerSession: number; // 0 = all questions in package
  kkm: number; // 75
}

export interface StudentIdentity {
  name: string;
  className: string;
  absen: string;
  character: CharacterId;
}

export interface AnsweredRecord {
  questionId: string;
  questionText: string;
  stimulus: string;
  type: QuestionType;
  isAnalyticalEssay?: boolean;
  cognitiveLevel: CognitiveLevel;
  options: string[];
  correctIndices: number[];
  selectedIndices: number[];
  bsStatements?: BsStatement[];
  selectedBsValues?: (boolean | null)[];
  isCorrect: boolean;
  explanation: string;
}

export interface StudentResult {
  id: string;
  studentName: string;
  className: string;
  absen: string;
  character: CharacterId;
  packageId: string;
  packageName: string;
  score: number;
  correctCount: number;
  wrongCount: number;
  totalQuestions: number;
  durationSeconds: number;
  status: 'TUNTAS' | 'REMEDIAL';
  completedAt: string;
  answers: AnsweredRecord[];
}

export interface TeacherAccount {
  id: string;
  username: string;
  fullName: string;
  school: string;
  email?: string;
  passwordHash: string;
  createdAt: string;
}

export interface AdminSession {
  role: 'superadmin' | 'teacher';
  username: string;
  fullName: string;
  email?: string;
  isCloudSynced?: boolean;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}
