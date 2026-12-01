import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flag,
  Heart,
  Lock,
  Monitor,
  Music,
  Pause,
  Play,
  RotateCcw,
  Smartphone,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AnsweredRecord,
  ExamPackage,
  ExamSettings,
  StudentIdentity,
  StudentResult,
  TkaQuestion,
} from '../types/nusaquest';
import {
  drawExplorer2D,
  drawGem2D,
  drawGroundAndPlatforms2D,
  drawLevelBackdrop2D,
  drawLevelGate2D,
  drawMonster2D,
  drawPrasastiBox2D,
  LEVEL_THEMES,
  LevelTheme,
  MonsterVariant,
  Particle2D,
  Platform2D,
} from '../game2d/renderer';
import { toneAudio } from '../utils/audio';
import { formatTimeMMSS, getSecondsUntilCutoff } from '../utils/helpers';
import { QuestionModal } from './QuestionModal';

interface PlatformerGameProps {
  student: StudentIdentity;
  examPackage: ExamPackage;
  settings: ExamSettings;
  onFinishExam: (result: StudentResult) => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', title: string, message?: string) => void;
}

interface PrasastiBoxState {
  id: string;
  x: number;
  yCenter: number;
  size: number;
  questionIndex: number;
  answered: boolean;
  isCorrect?: boolean;
  bounceOffset: number;
}

interface GemState {
  id: string;
  x: number;
  y: number;
  collected: boolean;
}

interface EnemyState {
  id: string;
  variant: MonsterVariant;
  x: number;
  minX: number;
  maxX: number;
  vx: number;
  halfW: number;
  height: number;
  alive: boolean;
  squashTimer: number;
}

interface LevelDefinition {
  index: number;
  theme: LevelTheme;
  questionIndices: number[];
  requiredCorrect: number;
}

interface WorldState {
  levelIndex: number;
  worldWidth: number;
  platforms: Platform2D[];
  boxes: PrasastiBoxState[];
  gems: GemState[];
  enemies: EnemyState[];
  flagX: number;
  player: {
    x: number;
    y: number;
    h: number;
    halfW: number;
    vx: number;
    vy: number;
    onGround: boolean;
    coyoteTimer: number;
    jumpBufferTimer: number;
    facing: 1 | -1;
    invulnTimer: number;
  };
  cameraX: number;
  particles: Particle2D[];
}

interface LevelUpState {
  fromLevel: number;
  toLevel: number;
  correct: number;
  total: number;
  required: number;
  nextTheme: LevelTheme;
}

function getQuestionDifficultyWeight(q: TkaQuestion): number {
  const cogScore = q.cognitiveLevel === 'C4' ? 0 : q.cognitiveLevel === 'C5' ? 20 : 40;
  const lenScore = Math.min(18, Math.floor(((q.stimulus?.length || 0) + q.question.length) / 35));

  if (q.isAnalyticalEssay) return 500 + cogScore + lenScore;
  if (q.type === 'BS' && q.bsStatements && q.bsStatements.length > 0) return 400 + cogScore + lenScore;
  if (q.type === 'PGK') return 300 + cogScore + lenScore;
  if (q.type === 'BS') return 240 + cogScore + lenScore;
  // Standard PG ordered C4 -> C5 -> C6 and lighter text -> heavier text
  return 100 + cogScore * 1.5 + lenScore;
}

function prepareSessionQuestions(pkg: ExamPackage, settings: ExamSettings): TkaQuestion[] {
  const limit =
    settings.questionsPerSession > 0
      ? Math.min(settings.questionsPerSession, pkg.questions.length)
      : pkg.questions.length;
  const selected = pkg.questions.slice(0, limit);

  // Sort from lightest (Level 1) to heaviest (Level 4) while preserving tie order
  const baseQuestions = selected
    .map((q, origIdx) => ({ q, origIdx, weight: getQuestionDifficultyWeight(q) }))
    .sort((a, b) => a.weight - b.weight || a.origIdx - b.origIdx)
    .map((item) => item.q);

  if (!settings.shuffleOptions) {
    return baseQuestions;
  }

  return baseQuestions.map((q) => {
    if (q.type === 'BS') return q;
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: q.correctIndices.includes(idx),
    }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return {
      ...q,
      options: indexed.map((item) => item.text),
      correctIndices: indexed
        .map((item, newIdx) => (item.isCorrect ? newIdx : -1))
        .filter((i) => i >= 0),
    };
  });
}

function buildLevelsPartition(totalQuestions: number): LevelDefinition[] {
  if (totalQuestions <= 0) {
    return [
      {
        index: 0,
        theme: LEVEL_THEMES[0],
        questionIndices: [],
        requiredCorrect: 0,
      },
    ];
  }

  const numLevels = totalQuestions >= 4 ? 4 : 1;
  const baseSize = Math.floor(totalQuestions / numLevels);
  const remainder = totalQuestions % numLevels;
  const levels: LevelDefinition[] = [];
  let cursor = 0;

  for (let i = 0; i < numLevels; i++) {
    const count = baseSize + (i < remainder ? 1 : 0);
    const questionIndices: number[] = [];
    for (let k = 0; k < count; k++) {
      questionIndices.push(cursor + k);
    }
    cursor += count;

    // 7 dari 10 benar untuk level isi 10 soal, proporsional >= 70% jika paket berjumlah lain
    const requiredCorrect = count >= 10 ? 7 : Math.max(1, Math.ceil(count * 0.7));
    levels.push({
      index: i,
      theme: LEVEL_THEMES[i] || LEVEL_THEMES[LEVEL_THEMES.length - 1],
      questionIndices,
      requiredCorrect,
    });
  }

  return levels;
}

function getMonsterOrderForLevel(levelIndex: number, idxInLevel: number): MonsterVariant {
  if (levelIndex === 0) {
    const pool: MonsterVariant[] = ['triceratops', 'golem', 'raptor', 'trex'];
    return pool[idxInLevel % pool.length];
  }
  if (levelIndex === 1) {
    const pool: MonsterVariant[] = ['raptor', 'triceratops', 'trex', 'golem'];
    return pool[idxInLevel % pool.length];
  }
  if (levelIndex === 2) {
    const pool: MonsterVariant[] = ['trex', 'raptor', 'golem', 'trex'];
    return pool[idxInLevel % pool.length];
  }
  const pool: MonsterVariant[] = ['trex', 'raptor', 'trex', 'golem'];
  return pool[idxInLevel % pool.length];
}

function buildLevelWorld(
  level: LevelDefinition,
  answersMap: Record<string, AnsweredRecord>,
  sessionQuestions: TkaQuestion[]
): WorldState {
  const count = level.questionIndices.length;
  const theme = level.theme;
  const segmentGap = theme.segmentGap;
  const worldWidth = Math.max(32, 11 + count * segmentGap + 12);

  const platforms: Platform2D[] = [];
  const boxes: PrasastiBoxState[] = [];
  const gems: GemState[] = [];
  const enemies: EnemyState[] = [];

  for (let i = 0; i < count; i++) {
    const globalQIdx = level.questionIndices[i];
    const q = sessionQuestions[globalQIdx];
    const existingAnswer = q ? answersMap[q.id] : undefined;
    const baseX = 8.4 + i * segmentGap;

    const waveStep = (i % 2 === 1 ? 0.22 : 0) + theme.platformBoost;
    const platAYTop = Math.min(2.3, 1.62 + waveStep * 0.65);
    const platBYTop = Math.min(3.15, 2.58 + waveStep * 0.8);

    // Primary stepped platform under/near box
    platforms.push({
      x: baseX - 1.5,
      yTop: platAYTop,
      w: Math.max(2.4, 3.1 - level.index * 0.14),
      thickness: 0.42,
    });

    // Higher reward platform
    platforms.push({
      x: baseX + segmentGap * 0.38,
      yTop: platBYTop,
      w: Math.max(1.9, 2.4 - level.index * 0.12),
      thickness: 0.42,
    });

    // Kotak Prasasti (?) positioned comfortably reachable above Platform A
    boxes.push({
      id: `box-L${level.index}-${i}`,
      x: baseX + 0.3,
      yCenter: platAYTop + 1.52,
      size: 1.05,
      questionIndex: globalQIdx,
      answered: Boolean(existingAnswer),
      isCorrect: existingAnswer?.isCorrect,
      bounceOffset: 0,
    });

    // Gems
    gems.push({ id: `gem-a-${level.index}-${i}`, x: baseX - 0.55, y: platAYTop + 0.68, collected: false });
    gems.push({
      id: `gem-b-${level.index}-${i}`,
      x: baseX + segmentGap * 0.48,
      y: platBYTop + 0.72,
      collected: false,
    });

    // Patrolling Monster Enemy (speed scales with level)
    const variant = getMonsterOrderForLevel(level.index, i);
    const baseSpeed =
      variant === 'raptor' ? 3.2 : variant === 'trex' ? 2.45 : variant === 'triceratops' ? 2.1 : 1.75;
    const scaledSpeed = baseSpeed * theme.speedMultiplier;
    const halfW = variant === 'trex' ? 0.62 : variant === 'triceratops' ? 0.65 : 0.5;
    const height = variant === 'trex' ? 1.65 : variant === 'golem' ? 1.35 : 1.25;

    enemies.push({
      id: `enemy-${level.index}-${i}`,
      variant,
      x: baseX + segmentGap * 0.52,
      minX: baseX + segmentGap * 0.2,
      maxX: baseX + segmentGap - 1.15,
      vx: i % 2 === 0 ? scaledSpeed : -scaledSpeed,
      halfW,
      height,
      alive: true,
      squashTimer: 0,
    });
  }

  // Extra guardians on higher levels (Level 2-4) near the end before the Gate
  for (let g = 0; g < theme.extraGuards && count >= 2; g++) {
    const targetSeg = Math.max(0, count - 1 - g * 2);
    const baseX = 8.4 + targetSeg * segmentGap;
    const variant: MonsterVariant = g % 2 === 0 ? 'trex' : 'raptor';
    const scaledSpeed = (variant === 'raptor' ? 3.45 : 2.7) * theme.speedMultiplier;
    enemies.push({
      id: `extra-guard-${level.index}-${g}`,
      variant,
      x: baseX + segmentGap * 0.75,
      minX: baseX + 1.2,
      maxX: baseX + segmentGap - 0.8,
      vx: -scaledSpeed,
      halfW: variant === 'trex' ? 0.62 : 0.5,
      height: variant === 'trex' ? 1.65 : 1.25,
      alive: true,
      squashTimer: 0,
    });
  }

  const flagX = 10.8 + count * segmentGap;

  return {
    levelIndex: level.index,
    worldWidth,
    platforms,
    boxes,
    gems,
    enemies,
    flagX,
    player: {
      x: 2.2,
      y: 0,
      h: 1.65,
      halfW: 0.4,
      vx: 0,
      vy: 0,
      onGround: true,
      coyoteTimer: 0,
      jumpBufferTimer: 0,
      facing: 1,
      invulnTimer: 0,
    },
    cameraX: 2.2,
    particles: [],
  };
}

export const PlatformerGame: React.FC<PlatformerGameProps> = ({
  student,
  examPackage,
  settings,
  onFinishExam,
  onNotify,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const sessionQuestions = useMemo(
    () => prepareSessionQuestions(examPackage, settings),
    [examPackage, settings]
  );
  const levels = useMemo(() => buildLevelsPartition(sessionQuestions.length), [sessionQuestions.length]);

  const totalQuestions = sessionQuestions.length;
  const totalExamSeconds = Math.max(60, settings.durationMinutes * 60);

  const [levelIndex, setLevelIndex] = useState<number>(0);
  const [secondsLeft, setSecondsLeft] = useState<number>(totalExamSeconds);
  const [lives, setLives] = useState<number>(3);
  const [gemScore, setGemScore] = useState<number>(0);
  const [answers, setAnswers] = useState<AnsweredRecord[]>([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(() => toneAudio.isMuted());
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => toneAudio.isBgmEnabled());
  const [hudHidden, setHudHidden] = useState<boolean>(false);
  const [hudHoverOpen, setHudHoverOpen] = useState<boolean>(false);
  const [levelUpState, setLevelUpState] = useState<LevelUpState | null>(null);
  const [levelRetryOpen, setLevelRetryOpen] = useState<boolean>(false);
  const [isTouchMode, setIsTouchMode] = useState<boolean>(() =>
    typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  );

  const answersMapRef = useRef<Record<string, AnsweredRecord>>({});
  const answersRef = useRef<AnsweredRecord[]>([]);
  answersRef.current = answers;

  const levelIndexRef = useRef<number>(levelIndex);
  levelIndexRef.current = levelIndex;
  const pausedRef = useRef<boolean>(paused);
  pausedRef.current = paused;
  const activeQuestionIdxRef = useRef<number | null>(activeQuestionIdx);
  activeQuestionIdxRef.current = activeQuestionIdx;
  const levelUpRef = useRef<LevelUpState | null>(levelUpState);
  levelUpRef.current = levelUpState;
  const levelRetryRef = useRef<boolean>(levelRetryOpen);
  levelRetryRef.current = levelRetryOpen;

  const finishedRef = useRef<boolean>(false);
  const startTimestampRef = useRef<number>(Date.now());
  const gateNoticeCooldownRef = useRef<number>(0);

  const inputRef = useRef({
    left: false,
    right: false,
    jumpQueued: false,
    pointerWalkDir: 0 as -1 | 0 | 1,
  });

  // Multi-touch pointer tracking for on-screen buttons
  const leftPointersRef = useRef<Set<number>>(new Set());
  const rightPointersRef = useRef<Set<number>>(new Set());
  const canvasPointerIdRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const lastTapTimeRef = useRef<number>(0);
  const viewTransformRef = useRef({ scale: 52, groundY: 500, playerAnchorX: 300 });

  const worldRef = useRef<WorldState | null>(null);
  if (!worldRef.current) {
    worldRef.current = buildLevelWorld(levels[0], answersMapRef.current, sessionQuestions);
  }

  const clearMovementInputs = useCallback(() => {
    inputRef.current.left = false;
    inputRef.current.right = false;
    inputRef.current.jumpQueued = false;
    inputRef.current.pointerWalkDir = 0;
    leftPointersRef.current.clear();
    rightPointersRef.current.clear();
    canvasPointerIdRef.current = null;
  }, []);

  const syncAnswersArray = useCallback(() => {
    const ordered = sessionQuestions
      .map((q) => answersMapRef.current[q.id])
      .filter((r): r is AnsweredRecord => Boolean(r));
    answersRef.current = ordered;
    setAnswers(ordered);
    return ordered;
  }, [sessionQuestions]);

  const getLevelStats = useCallback(
    (idx: number) => {
      const lvl = levels[idx] || levels[0];
      let correct = 0;
      let answered = 0;
      for (const qIdx of lvl.questionIndices) {
        const q = sessionQuestions[qIdx];
        const rec = q ? answersMapRef.current[q.id] : undefined;
        if (rec) {
          answered++;
          if (rec.isCorrect) correct++;
        }
      }
      const total = lvl.questionIndices.length;
      const remaining = Math.max(0, total - answered);
      const maxPossible = correct + remaining;
      return {
        level: lvl,
        correct,
        answered,
        total,
        remaining,
        maxPossible,
        required: lvl.requiredCorrect,
        unlocked: correct >= lvl.requiredCorrect,
      };
    },
    [levels, sessionQuestions]
  );

  const finalizeExam = useCallback(
    (reason?: string) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      clearMovementInputs();
      toneAudio.stopBgm();
      void toneAudio.playFinish();

      const currentAnswers = syncAnswersArray();
      const answeredIds = new Set(currentAnswers.map((a) => a.questionId));
      const fullAnswers: AnsweredRecord[] = [...currentAnswers];

      for (const q of sessionQuestions) {
        if (!answeredIds.has(q.id)) {
          fullAnswers.push({
            questionId: q.id,
            questionText: q.question,
            stimulus: q.stimulus,
            type: q.type,
            isAnalyticalEssay: q.isAnalyticalEssay,
            cognitiveLevel: q.cognitiveLevel,
            options: q.options,
            correctIndices: q.correctIndices,
            selectedIndices: [],
            bsStatements: q.bsStatements,
            selectedBsValues: q.bsStatements ? q.bsStatements.map(() => null) : undefined,
            isCorrect: false,
            explanation: q.explanation,
          });
        }
      }

      const correctCount = fullAnswers.filter((a) => a.isCorrect).length;
      const wrongCount = Math.max(0, sessionQuestions.length - correctCount);
      const score =
        sessionQuestions.length > 0 ? Math.round((correctCount / sessionQuestions.length) * 100) : 0;
      const elapsedSeconds = Math.max(
        1,
        Math.round((Date.now() - startTimestampRef.current) / 1000)
      );

      if (reason) {
        onNotify('info', 'Ujian Selesai', reason);
      }

      onFinishExam({
        id: `res-${Date.now()}`,
        studentName: student.name,
        className: student.className,
        absen: student.absen,
        character: student.character,
        packageId: examPackage.id,
        packageName: examPackage.name,
        score,
        correctCount,
        wrongCount,
        totalQuestions: sessionQuestions.length,
        durationSeconds: Math.min(elapsedSeconds, totalExamSeconds),
        status: score >= settings.kkm ? 'TUNTAS' : 'REMEDIAL',
        completedAt: new Date().toISOString(),
        answers: fullAnswers,
      });
    },
    [
      clearMovementInputs,
      examPackage,
      onFinishExam,
      onNotify,
      sessionQuestions,
      settings.kkm,
      student,
      syncAnswersArray,
      totalExamSeconds,
    ]
  );

  const loadLevel = useCallback(
    (nextIdx: number, restoreBonusHeart: boolean) => {
      const targetLevel = levels[nextIdx];
      if (!targetLevel) return;
      clearMovementInputs();
      worldRef.current = buildLevelWorld(targetLevel, answersMapRef.current, sessionQuestions);
      setLevelIndex(nextIdx);
      setLevelUpState(null);
      setLevelRetryOpen(false);
      gateNoticeCooldownRef.current = 0;

      if (restoreBonusHeart) {
        setLives((prev) => Math.min(3, prev + 1));
      }

      onNotify(
        'success',
        `Level ${targetLevel.index + 1}: ${targetLevel.theme.name}`,
        `Tingkat ${targetLevel.theme.difficultyLabel} — Jawab minimal ${targetLevel.requiredCorrect} dari ${targetLevel.questionIndices.length} soal dengan benar untuk membuka gerbang.`
      );
    },
    [clearMovementInputs, levels, onNotify, sessionQuestions]
  );

  const handleConfirmNextLevel = useCallback(() => {
    if (!levelUpState) return;
    loadLevel(levelUpState.toLevel - 1, true);
  }, [levelUpState, loadLevel]);

  const handleRetryCurrentLevel = useCallback(() => {
    const currentLevel = levels[levelIndexRef.current];
    if (!currentLevel) return;

    // Clear recorded answers for ONLY this level's questions so student can re-attempt them
    for (const qIdx of currentLevel.questionIndices) {
      const q = sessionQuestions[qIdx];
      if (q) {
        delete answersMapRef.current[q.id];
      }
    }
    syncAnswersArray();
    setLives(3);
    clearMovementInputs();
    worldRef.current = buildLevelWorld(currentLevel, answersMapRef.current, sessionQuestions);
    setLevelRetryOpen(false);
    gateNoticeCooldownRef.current = 0;
    onNotify(
      'info',
      `Mengulang Level ${currentLevel.index + 1}`,
      `Kotak Prasasti pada level ini direset. Selesaikan minimal ${currentLevel.requiredCorrect} benar untuk naik level.`
    );
  }, [clearMovementInputs, levels, onNotify, sessionQuestions, syncAnswersArray]);

  // Countdown Timer & Hard Cutoff Enforcement
  useEffect(() => {
    const timer = setInterval(() => {
      if (finishedRef.current) return;

      const cutoffSecs = getSecondsUntilCutoff(settings, new Date());
      if (cutoffSecs !== null && cutoffSecs <= 0) {
        finalizeExam('Waktu jadwal ujian (Jam Akhir) telah berakhir. Jawaban otomatis dikumpulkan.');
        return;
      }

      if (
        pausedRef.current ||
        activeQuestionIdxRef.current !== null ||
        levelUpRef.current !== null ||
        levelRetryRef.current
      ) {
        return;
      }

      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          finalizeExam('Waktu pengerjaan habis. Jawaban otomatis dikumpulkan.');
          return 0;
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [finalizeExam, settings]);

  // Keyboard Controls + Blur Safety Reset
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (levelUpRef.current && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleConfirmNextLevel();
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        if (activeQuestionIdxRef.current === null) {
          setMuted(toneAudio.toggleMute());
        }
        return;
      }

      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') {
        if (activeQuestionIdxRef.current === null && !levelUpRef.current && !levelRetryRef.current) {
          setPaused((prev) => !prev);
          clearMovementInputs();
        }
        return;
      }

      if (
        activeQuestionIdxRef.current !== null ||
        pausedRef.current ||
        levelUpRef.current !== null ||
        levelRetryRef.current
      ) {
        return;
      }

      setIsTouchMode(false);
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        inputRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        inputRef.current.right = true;
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === ' ') {
        e.preventDefault();
        inputRef.current.jumpQueued = true;
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        inputRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        inputRef.current.right = false;
      }
    };

    const onBlur = () => clearMovementInputs();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
    };
  }, [clearMovementInputs, handleConfirmNextLevel]);

  // Mario Bros Chiptune BGM Lifecycle
  useEffect(() => {
    void toneAudio.startBgm();
    const unlockBgm = () => {
      if (!finishedRef.current && !pausedRef.current && toneAudio.isBgmEnabled() && !toneAudio.isMuted()) {
        void toneAudio.startBgm();
      }
    };
    window.addEventListener('pointerdown', unlockBgm, { passive: true });
    window.addEventListener('keydown', unlockBgm, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', unlockBgm);
      window.removeEventListener('keydown', unlockBgm);
      toneAudio.setBgmDucked(false);
      toneAudio.stopBgm();
    };
  }, []);

  useEffect(() => {
    toneAudio.setBgmDucked(activeQuestionIdx !== null || levelUpState !== null || levelRetryOpen);
  }, [activeQuestionIdx, levelUpState, levelRetryOpen]);

  useEffect(() => {
    if (paused) {
      toneAudio.pauseBgm();
    } else if (bgmEnabled && !muted && !finishedRef.current) {
      void toneAudio.startBgm();
    }
  }, [paused, bgmEnabled, muted]);

  // Lightweight 2D Canvas Game Loop (Responsive for HP, Tablet, Desktop)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const w = container?.clientWidth || window.innerWidth;
      const h = container?.clientHeight || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.visualViewport?.addEventListener('resize', handleResize);
    let resizeObs: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && container) {
      resizeObs = new ResizeObserver(handleResize);
      resizeObs.observe(container);
    }

    const spawnParticles = (world: WorldState, x: number, y: number, color: string, count: number) => {
      for (let i = 0; i < count; i++) {
        world.particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 6.5,
          vy: Math.random() * 5.4 + 1.8,
          life: 0.52,
          maxLife: 0.52,
          color,
          size: 3.5 + Math.random() * 3.5,
        });
      }
    };

    let disposed = false;
    let rafId = 0;
    const startMs = performance.now();
    let prevMs = startMs;

    const tick = (nowMs: number) => {
      if (disposed) return;
      const world = worldRef.current;
      if (!world) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(0.045, Math.max(0.001, (nowMs - prevMs) * 0.001));
      prevMs = nowMs;
      const elapsed = (nowMs - startMs) * 0.001;
      const p = world.player;
      const activeLvl = levels[world.levelIndex] || levels[0];
      const theme = activeLvl.theme;
      const isModalOpen =
        pausedRef.current ||
        activeQuestionIdxRef.current !== null ||
        levelUpRef.current !== null ||
        levelRetryRef.current ||
        finishedRef.current;

      if (gateNoticeCooldownRef.current > 0) {
        gateNoticeCooldownRef.current = Math.max(0, gateNoticeCooldownRef.current - dt);
      }

      // === PHYSICS ===
      if (!isModalOpen) {
        const moveSpeed = 7.4;
        const moveDir =
          (inputRef.current.right ? 1 : 0) -
          (inputRef.current.left ? 1 : 0) +
          inputRef.current.pointerWalkDir;
        const clampedDir = Math.max(-1, Math.min(1, moveDir));

        p.vx = clampedDir * moveSpeed;
        if (clampedDir !== 0) p.facing = clampedDir > 0 ? 1 : -1;

        if (inputRef.current.jumpQueued) {
          p.jumpBufferTimer = 0.12;
          inputRef.current.jumpQueued = false;
        } else if (p.jumpBufferTimer > 0) {
          p.jumpBufferTimer = Math.max(0, p.jumpBufferTimer - dt);
        }

        if (p.onGround) {
          p.coyoteTimer = 0.11;
        } else if (p.coyoteTimer > 0) {
          p.coyoteTimer = Math.max(0, p.coyoteTimer - dt);
        }

        if (p.jumpBufferTimer > 0 && p.coyoteTimer > 0) {
          p.vy = 13.8;
          p.onGround = false;
          p.coyoteTimer = 0;
          p.jumpBufferTimer = 0;
          void toneAudio.playJump();
        }

        p.vy -= 28.5 * dt;
        if (p.vy < -22) p.vy = -22;

        p.x += p.vx * dt;
        if (p.x < 1.0) p.x = 1.0;
        if (p.x > world.worldWidth - 1.0) p.x = world.worldWidth - 1.0;

        const prevY = p.y;
        p.y += p.vy * dt;
        p.onGround = false;

        if (p.y <= 0) {
          p.y = 0;
          p.vy = 0;
          p.onGround = true;
        }

        for (const plat of world.platforms) {
          const overlapX = p.x + p.halfW > plat.x + 0.08 && p.x - p.halfW < plat.x + plat.w - 0.08;
          if (overlapX && p.vy <= 0 && prevY >= plat.yTop - 0.2 && p.y <= plat.yTop) {
            p.y = plat.yTop;
            p.vy = 0;
            p.onGround = true;
          }
        }

        // Kotak Prasasti (?) collision — skippable unless touched!
        for (const box of world.boxes) {
          if (box.bounceOffset > 0) {
            box.bounceOffset = Math.max(0, box.bounceOffset - 1.9 * dt);
          }

          const halfS = box.size * 0.5;
          const boxLeft = box.x - halfS;
          const boxRight = box.x + halfS;
          const boxBottom = box.yCenter - halfS;
          const boxTop = box.yCenter + halfS;

          const overlapX = p.x + p.halfW > boxLeft && p.x - p.halfW < boxRight;
          const overlapY = p.y + p.h > boxBottom && p.y < boxTop;

          if (overlapX && overlapY) {
            if (p.vy > 0 && prevY + p.h <= boxBottom + 0.35) {
              p.y = boxBottom - p.h;
              p.vy = -2.2;
              box.bounceOffset = 0.32;
              if (!box.answered) {
                void toneAudio.playPrasasti();
                spawnParticles(world, box.x, boxTop + 0.2, '#F59E0B', 14);
                clearMovementInputs();
                setActiveQuestionIdx(box.questionIndex);
              }
            } else if (p.vy <= 0 && prevY >= boxTop - 0.28) {
              p.y = boxTop;
              p.vy = 0;
              p.onGround = true;
            } else if (!box.answered) {
              void toneAudio.playPrasasti();
              box.bounceOffset = 0.28;
              spawnParticles(world, box.x, box.yCenter, '#F59E0B', 12);
              clearMovementInputs();
              setActiveQuestionIdx(box.questionIndex);
            }
          }
        }

        // Collect Gems
        for (const gem of world.gems) {
          if (gem.collected) continue;
          const dx = p.x - gem.x;
          const dy = p.y + p.h * 0.5 - gem.y;
          if (Math.hypot(dx, dy) < 0.85) {
            gem.collected = true;
            setGemScore((s) => s + 10);
            void toneAudio.playGem();
            spawnParticles(world, gem.x, gem.y, '#38BDF8', 10);
          }
        }

        // Monster Patrol & Stomp Combat
        if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);

        for (const enemy of world.enemies) {
          if (!enemy.alive) {
            if (enemy.squashTimer > 0) {
              enemy.squashTimer = Math.max(0, enemy.squashTimer - dt);
            }
            continue;
          }

          enemy.x += enemy.vx * dt;
          if (enemy.x <= enemy.minX) {
            enemy.x = enemy.minX;
            enemy.vx = Math.abs(enemy.vx);
          } else if (enemy.x >= enemy.maxX) {
            enemy.x = enemy.maxX;
            enemy.vx = -Math.abs(enemy.vx);
          }

          const hitX = Math.abs(p.x - enemy.x) < p.halfW + enemy.halfW * 0.82;
          const hitY = p.y < enemy.height && p.y + p.h > 0.05;
          if (hitX && hitY) {
            if (p.vy < 0 && prevY >= enemy.height - 0.68) {
              enemy.alive = false;
              enemy.squashTimer = 0.28;
              p.vy = 10.0;
              setGemScore((s) => s + 20);
              void toneAudio.playStomp();
              spawnParticles(world, enemy.x, enemy.height * 0.8, '#EF4444', 14);
            } else if (p.invulnTimer <= 0) {
              p.invulnTimer = 1.6;
              p.vy = 6.8;
              p.x = Math.max(1.0, Math.min(world.worldWidth - 1.0, p.x + (p.x < enemy.x ? -0.9 : 0.9)));
              void toneAudio.playHurt();
              spawnParticles(world, p.x, p.y + 0.9, '#DC2626', 12);
              setLives((prevLives) => {
                const next = prevLives - 1;
                if (next <= 0) {
                  setTimeout(() => {
                    finalizeExam('Nyawa petualang habis. Jawaban yang terkumpul otomatis disimpan.');
                  }, 120);
                }
                return Math.max(0, next);
              });
            }
          }
        }

        // Level Gate / Finish Trigger (Requires 7/10 Correct in Current Level)
        if (Math.abs(p.x - world.flagX) < 1.3) {
          const stats = getLevelStats(world.levelIndex);
          if (stats.unlocked) {
            if (world.levelIndex < levels.length - 1) {
              clearMovementInputs();
              toneAudio.playFinish();
              const nextTheme = levels[world.levelIndex + 1].theme;
              setLevelUpState({
                fromLevel: world.levelIndex + 1,
                toLevel: world.levelIndex + 2,
                correct: stats.correct,
                total: stats.total,
                required: stats.required,
                nextTheme,
              });
            } else {
              finalizeExam('Selamat! Kamu menaklukkan seluruh 4 Level Ekspedisi Sejarah.');
            }
          } else {
            // Gate Locked: push player slightly back and either instruct to revisit skipped boxes or offer Retry Level
            p.x = Math.max(1.2, world.flagX - 1.85);
            p.vx = 0;
            if (stats.maxPossible < stats.required) {
              clearMovementInputs();
              void toneAudio.playWrong();
              setLevelRetryOpen(true);
            } else if (gateNoticeCooldownRef.current <= 0) {
              gateNoticeCooldownRef.current = 2.4;
              void toneAudio.playWrong();
              onNotify(
                'warning',
                `Gerbang Level ${world.levelIndex + 1} Terkunci`,
                `Baru benar ${stats.correct}/${stats.required}. Kembali ke kiri untuk membuka ${stats.remaining} Kotak (?) yang dilewati.`
              );
            }
          }
        }
      }

      // Update Particles
      for (let i = world.particles.length - 1; i >= 0; i--) {
        const pt = world.particles[i];
        pt.life -= dt;
        if (pt.life <= 0) {
          world.particles.splice(i, 1);
          continue;
        }
        pt.vy -= 14 * dt;
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
      }

      // Smooth Camera Follow
      world.cameraX += (p.x - world.cameraX) * Math.min(1, dt * 7.5);

      // === RENDER 2D CANVAS ===
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      // Responsive scale: ensures comfortable horizontal visibility on portrait phones, tablets, and desktops
      const scale = Math.max(30, Math.min(64, Math.min(h * 0.088, w * 0.095)));
      const groundY = w < 640 ? h * 0.77 : h * 0.81;
      const anchorX = w < 640 ? w * 0.36 : w * 0.34;

      viewTransformRef.current = { scale, groundY, playerAnchorX: anchorX };

      const worldToScreenX = (wx: number) => anchorX + (wx - world.cameraX) * scale;
      const worldToScreenY = (wy: number) => groundY - wy * scale;

      ctx.clearRect(0, 0, w, h);

      drawLevelBackdrop2D(ctx, w, h, world.cameraX, groundY, elapsed, theme);
      drawGroundAndPlatforms2D(ctx, w, h, world.cameraX, groundY, scale, world.platforms, worldToScreenX, theme);

      // Kotak Prasasti (?)
      for (let i = 0; i < world.boxes.length; i++) {
        const box = world.boxes[i];
        const sx = worldToScreenX(box.x);
        if (sx < -80 || sx > w + 80) continue;
        const bob = box.answered ? 0 : Math.sin(elapsed * 2.4 + i) * 3;
        const sy = worldToScreenY(box.yCenter + box.bounceOffset) + bob;
        drawPrasastiBox2D(
          ctx,
          sx,
          sy,
          box.size * scale,
          box.answered,
          `#${box.questionIndex + 1}`,
          elapsed,
          box.isCorrect
        );
      }

      // Gems
      for (const gem of world.gems) {
        if (gem.collected) continue;
        const sx = worldToScreenX(gem.x);
        if (sx < -50 || sx > w + 50) continue;
        drawGem2D(ctx, sx, worldToScreenY(gem.y), scale * 0.32, elapsed);
      }

      // Level Gate / Finish Portal
      const stats = getLevelStats(world.levelIndex);
      const gateScreenX = worldToScreenX(world.flagX);
      if (gateScreenX > -140 && gateScreenX < w + 140) {
        drawLevelGate2D(
          ctx,
          gateScreenX,
          groundY,
          scale,
          stats.unlocked,
          stats.correct,
          stats.required,
          world.levelIndex === levels.length - 1,
          elapsed
        );
      }

      // Helpful directional cue if player passed boxes and approaches locked gate
      if (!stats.unlocked && stats.remaining > 0 && world.flagX - p.x < 9.5) {
        const unansweredBox = world.boxes.find((b) => !b.answered);
        if (unansweredBox && unansweredBox.x < p.x - 1.5) {
          ctx.save();
          ctx.fillStyle = 'rgba(27, 67, 50, 0.92)';
          ctx.strokeStyle = '#F59E0B';
          ctx.lineWidth = 2;
          const tipW = Math.min(270, w - 24);
          const tipX = Math.max(12, w / 2 - tipW / 2);
          const tipY = Math.max(78, groundY - scale * 5.2);
          ctx.beginPath();
          ctx.roundRect(tipX, tipY, tipW, 34, 8);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FDF6E3';
          ctx.font = '700 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(
            `← Ada ${stats.remaining} Kotak ? terlewati (${stats.correct}/${stats.required} benar)`,
            tipX + tipW / 2,
            tipY + 17
          );
          ctx.restore();
        }
      }

      // Monsters
      for (let i = 0; i < world.enemies.length; i++) {
        const enemy = world.enemies[i];
        const sx = worldToScreenX(enemy.x);
        if (sx < -120 || sx > w + 120) continue;
        drawMonster2D(
          ctx,
          sx,
          groundY,
          scale * (enemy.variant === 'trex' ? 1.12 : 0.96),
          enemy.variant,
          enemy.vx >= 0 ? 1 : -1,
          enemy.alive,
          enemy.squashTimer,
          elapsed,
          i,
          theme.levelNumber
        );
      }

      // Explorer Hero
      drawExplorer2D(
        ctx,
        worldToScreenX(p.x),
        worldToScreenY(p.y),
        scale,
        student.character,
        p.facing,
        p.vx,
        p.onGround,
        p.invulnTimer,
        elapsed
      );

      // Particles
      for (const pt of world.particles) {
        const sx = worldToScreenX(pt.x);
        const sy = worldToScreenY(pt.y);
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(sx, sy, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.visualViewport?.removeEventListener('resize', handleResize);
      resizeObs?.disconnect();
    };
  }, [clearMovementInputs, finalizeExam, getLevelStats, levels, onNotify, student.character]);

  // Direct Canvas Mouse & Touch Controls (works across phone, tablet, mouse)
  const handleArenaPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activeQuestionIdx !== null || paused || levelUpState || levelRetryOpen) return;
    if (e.pointerType === 'touch') setIsTouchMode(true);

    const world = worldRef.current;
    if (!world) return;

    canvasPointerIdRef.current = e.pointerId;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unsupported
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const { scale, groundY, playerAnchorX } = viewTransformRef.current;
    const playerScreenX = playerAnchorX + (world.player.x - world.cameraX) * scale;
    const playerScreenY = groundY - (world.player.y + world.player.h * 0.5) * scale;

    const now = Date.now();
    if (now - lastTapTimeRef.current < 280) {
      inputRef.current.jumpQueued = true;
    }
    lastTapTimeRef.current = now;

    if (clickY < playerScreenY - 26) {
      inputRef.current.jumpQueued = true;
    }

    if (clickX < playerScreenX - 24) {
      inputRef.current.pointerWalkDir = -1;
    } else if (clickX > playerScreenX + 24) {
      inputRef.current.pointerWalkDir = 1;
    }

    touchStartYRef.current = e.clientY;
  };

  const handleArenaPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (canvasPointerIdRef.current !== e.pointerId) return;
    if (touchStartYRef.current !== null && touchStartYRef.current - e.clientY > 34) {
      inputRef.current.jumpQueued = true;
      touchStartYRef.current = e.clientY;
    }
  };

  const handleArenaPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (canvasPointerIdRef.current === e.pointerId) {
      canvasPointerIdRef.current = null;
      inputRef.current.pointerWalkDir = 0;
      touchStartYRef.current = null;
    }
  };

  const handleArenaWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (e.deltaY < -10) {
      inputRef.current.jumpQueued = true;
    }
  };

  // Multi-touch pointer handlers for on-screen Left / Right / Jump controls
  const bindLeftDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (e.pointerType === 'touch') setIsTouchMode(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // noop
    }
    leftPointersRef.current.add(e.pointerId);
    inputRef.current.left = true;
  };

  const bindLeftUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    leftPointersRef.current.delete(e.pointerId);
    if (leftPointersRef.current.size === 0) {
      inputRef.current.left = false;
    }
  };

  const bindRightDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (e.pointerType === 'touch') setIsTouchMode(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // noop
    }
    rightPointersRef.current.add(e.pointerId);
    inputRef.current.right = true;
  };

  const bindRightUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    rightPointersRef.current.delete(e.pointerId);
    if (rightPointersRef.current.size === 0) {
      inputRef.current.right = false;
    }
  };

  const bindJumpDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (e.pointerType === 'touch') setIsTouchMode(true);
    inputRef.current.jumpQueued = true;
  };

  const handleQuestionComplete = (record: AnsweredRecord) => {
    answersMapRef.current[record.questionId] = record;
    const updated = syncAnswersArray();

    if (worldRef.current && activeQuestionIdx !== null) {
      const targetBox = worldRef.current.boxes.find((b) => b.questionIndex === activeQuestionIdx);
      if (targetBox) {
        targetBox.answered = true;
        targetBox.isCorrect = record.isCorrect;
      }
    }

    setActiveQuestionIdx(null);

    const stats = getLevelStats(levelIndex);
    if (stats.unlocked && stats.correct === stats.required && record.isCorrect) {
      onNotify(
        'success',
        `Gerbang Level ${levelIndex + 1} Terbuka!`,
        levelIndex < levels.length - 1
          ? `Kamu mencapai ${stats.correct}/${stats.required} jawaban benar. Menuju gerbang portal untuk naik ke Level ${levelIndex + 2}!`
          : `Syarat ${stats.correct}/${stats.required} benar terpenuhi! Menuju gerbang finis di ujung level.`
      );
    } else if (updated.length >= totalQuestions && stats.unlocked) {
      onNotify(
        'success',
        'Semua Soal Selesai!',
        'Menuju gerbang finis atau klik Selesaikan di HUD.'
      );
    } else if (!stats.unlocked && stats.maxPossible < stats.required) {
      setLevelRetryOpen(true);
    }
  };

  const currentLevelStats = getLevelStats(levelIndex);
  const currentTheme = currentLevelStats.level.theme;
  const answeredCount = answers.length;
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const estimatedScore =
    totalQuestions > 0 ? Math.round((correctSoFar / totalQuestions) * 100) : 0;
  const isTimeCritical = secondsLeft <= 60;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[70] bg-[#0F172A] overflow-hidden select-none">
      {/* Lightweight 2D HTML5 Canvas Arena */}
      <canvas
        ref={canvasRef}
        onPointerDown={handleArenaPointerDown}
        onPointerMove={handleArenaPointerMove}
        onPointerUp={handleArenaPointerUp}
        onPointerCancel={handleArenaPointerUp}
        onWheel={handleArenaWheel}
        className="w-full h-full block touch-none cursor-crosshair"
      />

      {/* Top Responsive HUD Bar */}
      <div
        onMouseEnter={() => setHudHoverOpen(true)}
        onMouseLeave={() => setHudHoverOpen(false)}
        className="fixed top-0 inset-x-0 z-20 pointer-events-none"
      >
        {hudHidden && !hudHoverOpen && (
          <div className="flex justify-center pt-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => setHudHidden(false)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold shadow-lg border transition-colors ${
                isTimeCritical
                  ? 'bg-red-700 text-white border-red-300'
                  : 'bg-[#1B4332]/95 text-[#FDF6E3] border-[#F59E0B]/60'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Lv {levelIndex + 1}/{levels.length}</span>
              <span className="font-mono tabular-nums">{formatTimeMMSS(secondsLeft)}</span>
              <span className="tabular-nums">
                · {currentLevelStats.correct}/{currentLevelStats.required} Benar
              </span>
            </button>
          </div>
        )}

        {(!hudHidden || hudHoverOpen) && (
          <header className="m-1.5 sm:m-3 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-2xl bg-[#1B4332]/95 text-[#FDF6E3] border border-[#F59E0B]/40 shadow-xl pointer-events-auto">
            <div className="flex flex-wrap items-center justify-between gap-2">
              {/* Left: Level Badge + Student Info */}
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold border shrink-0 ${currentTheme.badgeClass}`}
                >
                  Lv {levelIndex + 1}/{levels.length} · {currentTheme.difficultyLabel}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate">
                    {currentTheme.name}{' '}
                    <span className="hidden md:inline font-normal opacity-80">
                      · {student.name} ({student.className})
                    </span>
                  </p>
                  <p className="text-[11px] text-[#FDE68A] inline-flex items-center gap-1">
                    {isTouchMode ? (
                      <>
                        <Smartphone className="w-3 h-3 shrink-0" /> Sentuh Layar / Panah
                      </>
                    ) : (
                      <>
                        <Monitor className="w-3 h-3 shrink-0" /> Keyboard / Mouse / Sentuh
                      </>
                    )}
                    <span className="hidden sm:inline opacity-80">
                      · Kotak (?) bisa dilewati, perlu {currentLevelStats.required}/{currentLevelStats.total} benar untuk naik level
                    </span>
                  </p>
                </div>
              </div>

              {/* Center: Gate Requirement, Lives, Score & Timer */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-semibold tabular-nums">
                <span
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border ${
                    currentLevelStats.unlocked
                      ? 'bg-emerald-600/80 border-emerald-300 text-white'
                      : 'bg-amber-900/60 border-amber-400/50 text-[#FDE68A]'
                  }`}
                  title="Syarat benar untuk membuka gerbang level berikutnya"
                >
                  {currentLevelStats.unlocked ? (
                    <Unlock className="w-3.5 h-3.5" />
                  ) : (
                    <Lock className="w-3.5 h-3.5" />
                  )}
                  <span>
                    Syarat: {currentLevelStats.correct}/{currentLevelStats.required}
                  </span>
                </span>

                <span className="inline-flex items-center gap-1" title="Nyawa">
                  <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                  {lives}
                </span>

                <span className="hidden xs:inline sm:inline">
                  Total: <strong>{answeredCount}/{totalQuestions}</strong>
                </span>

                <span className="hidden md:inline">
                  Est. Nilai: <strong className="text-[#FDE68A]">{estimatedScore}</strong>
                </span>

                <span className="hidden lg:inline text-sky-300">
                  Permata: {gemScore}
                </span>

                <span
                  className={`px-2 py-1 rounded-lg font-mono font-bold tabular-nums border ${
                    isTimeCritical
                      ? 'bg-red-700 text-white border-red-300'
                      : 'bg-white/10 text-[#FDF6E3] border-white/20'
                  }`}
                >
                  {formatTimeMMSS(secondsLeft)}
                </span>
              </div>

              {/* Right: Audio, Pause, Auto-hide, Finish */}
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setBgmEnabled(toneAudio.toggleBgm())}
                  title={bgmEnabled ? 'Matikan musik Mario Bros' : 'Nyalakan musik Mario Bros'}
                  className={`min-h-[38px] inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                    bgmEnabled && !muted
                      ? 'bg-[#F59E0B]/25 text-[#FDE68A] border border-[#F59E0B]/50'
                      : 'bg-white/10 text-[#FDF6E3]/65 hover:bg-white/20'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{bgmEnabled ? 'Musik' : 'Off'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMuted(toneAudio.toggleMute())}
                  aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearMovementInputs();
                    setPaused((p) => !p);
                  }}
                  aria-label={paused ? 'Lanjutkan game' : 'Jeda game'}
                  className="min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setHudHidden(true)}
                  title="Sembunyikan HUD otomatis"
                  className="hidden sm:flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <EyeOff className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam()}
                  className="min-h-[38px] inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold transition-colors"
                >
                  <Flag className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Selesaikan</span>
                </button>
              </div>
            </div>
          </header>
        )}
      </div>

      {/* On-Screen Adaptive Multi-Touch Arrow & Jump Controls (Phone / Tablet / Mouse) */}
      <div className="fixed bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-5 z-20 flex items-end justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 sm:gap-3 pointer-events-auto">
          <button
            type="button"
            aria-label="Jalan ke kiri"
            onPointerDown={bindLeftDown}
            onPointerUp={bindLeftUp}
            onPointerCancel={bindLeftUp}
            onLostPointerCapture={bindLeftUp}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/90 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/80 shadow-lg flex items-center justify-center touch-none select-none"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            type="button"
            aria-label="Jalan ke kanan"
            onPointerDown={bindRightDown}
            onPointerUp={bindRightUp}
            onPointerCancel={bindRightUp}
            onLostPointerCapture={bindRightUp}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/90 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/80 shadow-lg flex items-center justify-center touch-none select-none"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        <button
          type="button"
          onPointerDown={bindJumpDown}
          className="pointer-events-auto px-5 sm:px-7 h-14 sm:h-16 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] active:scale-95 text-[#1B4332] font-display font-bold text-sm sm:text-base border-2 border-[#1B4332] shadow-lg inline-flex items-center gap-1.5 touch-none select-none"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          LOMPAT
        </button>
      </div>

      {/* Pause Overlay */}
      {paused && activeQuestionIdx === null && !levelUpState && !levelRetryOpen && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#081C15]/80 p-4">
          <div className="bg-[#FDF6E3] rounded-2xl border border-[#1B4332]/20 p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#1B4332]">
              Level {levelIndex + 1} Dijeda
            </h3>
            <p className="text-sm text-[#1B4332]/80">
              Kamu bebas melewati Kotak (?), tetapi gerbang naik ke level berikutnya hanya terbuka jika{' '}
              <strong>minimal {currentLevelStats.required} dari {currentLevelStats.total} soal</strong>{' '}
              pada level ini dijawab benar.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] font-bold text-sm hover:bg-[#143326]"
              >
                Lanjutkan Bermain
              </button>
              <button
                type="button"
                onClick={() => finalizeExam('Ujian diselesaikan oleh peserta.')}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#F59E0B] text-[#1B4332] font-bold text-sm hover:bg-[#D97706]"
              >
                Kumpulkan &amp; Lihat Hasil
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Level Up Celebration Overlay */}
      {levelUpState && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#081C15]/80 p-4">
          <div className="bg-[#FDF6E3] rounded-2xl border-2 border-[#F59E0B] p-6 sm:p-8 max-w-md w-full text-center shadow-2xl space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white mx-auto flex items-center justify-center shadow-md">
              <Sparkles className="w-7 h-7" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Gerbang Level {levelUpState.fromLevel} Terbuka!
              </p>
              <h3 className="font-display text-2xl font-bold text-[#1B4332] mt-1">
                Naik ke Level {levelUpState.toLevel}
              </h3>
              <p className="text-sm font-semibold text-[#D97706] mt-0.5">
                {levelUpState.nextTheme.name} ({levelUpState.nextTheme.difficultyLabel})
              </p>
            </div>
            <div className="rounded-xl bg-white border border-[#1B4332]/15 p-3.5 text-sm text-[#1B4332]/85 space-y-1">
              <p>
                Capaian Level {levelUpState.fromLevel}:{' '}
                <strong className="text-emerald-700">
                  {levelUpState.correct}/{levelUpState.total} benar
                </strong>{' '}
                (Syarat: {levelUpState.required} benar)
              </p>
              <p className="text-xs text-[#1B4332]/70">
                Bonus +1 nyawa petualang (maks. 3). Soal &amp; monster di level baru semakin menantang!
              </p>
            </div>
            <button
              type="button"
              onClick={handleConfirmNextLevel}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] font-bold text-sm transition-colors"
            >
              Lanjut ke Level {levelUpState.toLevel}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Level Gate Unreachable Retry Modal */}
      {levelRetryOpen && !levelUpState && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-[#081C15]/80 p-4">
          <div className="bg-[#FDF6E3] rounded-2xl border-2 border-red-400 p-6 sm:p-8 max-w-md w-full text-center shadow-2xl space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-600 text-white mx-auto flex items-center justify-center shadow-md">
              <Lock className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-[#1B4332]">
                Syarat Naik Level Belum Tercapai
              </h3>
              <p className="text-sm text-[#1B4332]/80 mt-2">
                Skor kamu di <strong>Level {levelIndex + 1}</strong> baru{' '}
                <strong>
                  {currentLevelStats.correct}/{currentLevelStats.total} benar
                </strong>{' '}
                (sisa kotak: {currentLevelStats.remaining}). Untuk membuka gerbang level, diperlukan
                minimal <strong>{currentLevelStats.required} jawaban benar</strong>.
              </p>
            </div>
            <div className="flex flex-col gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleRetryCurrentLevel}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Ulangi Level {levelIndex + 1} &amp; Kejar {currentLevelStats.required} Benar
              </button>
              <button
                type="button"
                onClick={() => finalizeExam('Peserta memilih mengumpulkan hasil ujian.')}
                className="w-full min-h-[44px] py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] font-bold text-sm transition-colors"
              >
                Selesaikan &amp; Lihat Hasil Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Question Modal Triggered by Kotak Prasasti */}
      <QuestionModal
        question={activeQuestionIdx !== null ? sessionQuestions[activeQuestionIdx] || null : null}
        questionNumber={(activeQuestionIdx ?? 0) + 1}
        totalQuestions={totalQuestions}
        onComplete={handleQuestionComplete}
      />
    </div>
  );
};
