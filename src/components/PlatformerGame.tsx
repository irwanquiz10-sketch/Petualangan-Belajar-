import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Flag,
  Heart,
  Monitor,
  Pause,
  Play,
  Smartphone,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  AnsweredRecord,
  ExamPackage,
  ExamSettings,
  StudentIdentity,
  StudentResult,
  TkaQuestion,
} from '../types/nusaquest';
import { toneAudio } from '../utils/audio';
import { formatTimeMMSS, getSecondsUntilCutoff } from '../utils/helpers';
import { CHARACTER_META } from './ExpeditionArtwork';
import { QuestionModal } from './QuestionModal';

interface PlatformerGameProps {
  student: StudentIdentity;
  examPackage: ExamPackage;
  settings: ExamSettings;
  onFinishExam: (result: StudentResult) => void;
  onNotify: (type: 'success' | 'error' | 'warning' | 'info', title: string, message?: string) => void;
}

interface Platform {
  x: number;
  y: number;
  w: number;
  h: number;
  isGround?: boolean;
}

interface PrasastiBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  questionIndex: number;
  answered: boolean;
  bounceOffset: number;
}

interface Gem {
  id: string;
  x: number;
  y: number;
  collected: boolean;
}

interface Enemy {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minX: number;
  maxX: number;
  vx: number;
  alive: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
  size: number;
}

function prepareSessionQuestions(pkg: ExamPackage, settings: ExamSettings): TkaQuestion[] {
  const limit =
    settings.questionsPerSession > 0
      ? Math.min(settings.questionsPerSession, pkg.questions.length)
      : pkg.questions.length;
  const baseQuestions = pkg.questions.slice(0, limit);

  if (!settings.shuffleOptions) {
    return baseQuestions;
  }

  return baseQuestions.map((q) => {
    if (q.type === 'BS') return q; // Keep Benar / Salah order intact
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: q.correctIndices.includes(idx),
    }));
    // Fisher-Yates shuffle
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

export const PlatformerGame: React.FC<PlatformerGameProps> = ({
  student,
  examPackage,
  settings,
  onFinishExam,
  onNotify,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sessionQuestions = useMemo(
    () => prepareSessionQuestions(examPackage, settings),
    [examPackage, settings]
  );

  const totalQuestions = sessionQuestions.length;
  const totalExamSeconds = Math.max(60, settings.durationMinutes * 60);

  const [secondsLeft, setSecondsLeft] = useState<number>(totalExamSeconds);
  const [lives, setLives] = useState<number>(3);
  const [gemScore, setGemScore] = useState<number>(0);
  const [answers, setAnswers] = useState<AnsweredRecord[]>([]);
  const [activeQuestionIdx, setActiveQuestionIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState<boolean>(false);
  const [muted, setMuted] = useState<boolean>(() => toneAudio.isMuted());
  const [hudHidden, setHudHidden] = useState<boolean>(false);
  const [hudHoverOpen, setHudHoverOpen] = useState<boolean>(false);
  const [isTouchMode, setIsTouchMode] = useState<boolean>(() =>
    typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  );

  const answersRef = useRef<AnsweredRecord[]>([]);
  answersRef.current = answers;
  const livesRef = useRef<number>(lives);
  livesRef.current = lives;
  const pausedRef = useRef<boolean>(paused);
  pausedRef.current = paused;
  const activeQuestionIdxRef = useRef<number | null>(activeQuestionIdx);
  activeQuestionIdxRef.current = activeQuestionIdx;
  const finishedRef = useRef<boolean>(false);
  const startTimestampRef = useRef<number>(Date.now());

  const inputRef = useRef({
    left: false,
    right: false,
    jumpQueued: false,
    pointerWalkDir: 0 as -1 | 0 | 1,
  });

  const touchStartYRef = useRef<number | null>(null);
  const lastTapTimeRef = useRef<number>(0);

  // Build world geometry scaled to totalQuestions
  const worldRef = useRef<{
    worldWidth: number;
    groundY: number;
    platforms: Platform[];
    boxes: PrasastiBox[];
    gems: Gem[];
    enemies: Enemy[];
    flagX: number;
    player: {
      x: number;
      y: number;
      w: number;
      h: number;
      vx: number;
      vy: number;
      onGround: boolean;
      facing: 1 | -1;
      invulnTimer: number;
    };
    cameraX: number;
    particles: Particle[];
  } | null>(null);

  if (!worldRef.current) {
    const groundY = 420;
    const segmentGap = 380;
    const worldWidth = Math.max(1800, 520 + totalQuestions * segmentGap + 420);
    const platforms: Platform[] = [{ x: 0, y: groundY, w: worldWidth, h: 160, isGround: true }];
    const boxes: PrasastiBox[] = [];
    const gems: Gem[] = [];
    const enemies: Enemy[] = [];

    for (let i = 0; i < totalQuestions; i++) {
      const baseX = 360 + i * segmentGap;
      // Low step platform
      platforms.push({ x: baseX - 60, y: groundY - 84, w: 160, h: 22 });
      // Higher platform near next section
      platforms.push({ x: baseX + 125, y: groundY - 148, w: 130, h: 22 });

      // Kotak Prasasti (?) easily reachable by jumping from ground or low platform
      boxes.push({
        id: `box-${i}`,
        x: baseX + 10,
        y: groundY - 186,
        w: 46,
        h: 46,
        questionIndex: i,
        answered: false,
        bounceOffset: 0,
      });

      // Gems
      gems.push({ id: `gem-a-${i}`, x: baseX - 20, y: groundY - 122, collected: false });
      gems.push({ id: `gem-b-${i}`, x: baseX + 175, y: groundY - 188, collected: false });

      // Patrolling enemy on ground between boxes
      enemies.push({
        id: `enemy-${i}`,
        x: baseX + 190,
        y: groundY - 34,
        w: 36,
        h: 34,
        minX: baseX + 120,
        maxX: baseX + 310,
        vx: i % 2 === 0 ? 78 : -78,
        alive: true,
      });
    }

    const flagX = 480 + totalQuestions * segmentGap;

    worldRef.current = {
      worldWidth,
      groundY,
      platforms,
      boxes,
      gems,
      enemies,
      flagX,
      player: {
        x: 80,
        y: groundY - 54,
        w: 38,
        h: 54,
        vx: 0,
        vy: 0,
        onGround: true,
        facing: 1,
        invulnTimer: 0,
      },
      cameraX: 0,
      particles: [],
    };
  }

  const finalizeExam = useCallback(
    (reason?: string) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      void toneAudio.playFinish();

      const currentAnswers = answersRef.current;
      // Fill unanswered questions as wrong so totalQuestions & Analisis Butir stay accurate
      const answeredIds = new Set(currentAnswers.map((a) => a.questionId));
      const fullAnswers: AnsweredRecord[] = [...currentAnswers];

      for (const q of sessionQuestions) {
        if (!answeredIds.has(q.id)) {
          fullAnswers.push({
            questionId: q.id,
            questionText: q.question,
            stimulus: q.stimulus,
            type: q.type,
            cognitiveLevel: q.cognitiveLevel,
            options: q.options,
            correctIndices: q.correctIndices,
            selectedIndices: [],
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
    [examPackage, onFinishExam, onNotify, sessionQuestions, settings.kkm, student, totalExamSeconds]
  );

  // Countdown Timer & Hard Cutoff Enforcement
  useEffect(() => {
    const timer = setInterval(() => {
      if (finishedRef.current) return;

      // Check hard schedule cutoff
      const cutoffSecs = getSecondsUntilCutoff(settings, new Date());
      if (cutoffSecs !== null && cutoffSecs <= 0) {
        finalizeExam('Waktu jadwal ujian (Jam Akhir) telah berakhir. Jawaban otomatis dikumpulkan.');
        return;
      }

      if (pausedRef.current || activeQuestionIdxRef.current !== null) return;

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

  // Keyboard Controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeQuestionIdxRef.current !== null || pausedRef.current) return;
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

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  // Main Canvas Game Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnParticles = (x: number, y: number, color: string, count = 10) => {
      const w = worldRef.current;
      if (!w) return;
      for (let i = 0; i < count; i++) {
        w.particles.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 200,
          vy: -Math.random() * 190 - 40,
          life: 0.55,
          color,
          size: 3 + Math.random() * 4,
        });
      }
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.04);
      lastTime = now;

      const world = worldRef.current;
      if (!world) return;

      const viewW = window.innerWidth;
      const viewH = window.innerHeight;
      const verticalOffset = Math.max(0, viewH - 540);

      // Update physics when active
      if (!pausedRef.current && activeQuestionIdxRef.current === null && !finishedRef.current) {
        const p = world.player;
        const speed = 290;
        const moveDir =
          (inputRef.current.right ? 1 : 0) -
          (inputRef.current.left ? 1 : 0) +
          inputRef.current.pointerWalkDir;
        const clampedDir = Math.max(-1, Math.min(1, moveDir));

        p.vx = clampedDir * speed;
        if (clampedDir !== 0) p.facing = clampedDir > 0 ? 1 : -1;

        if (inputRef.current.jumpQueued && p.onGround) {
          p.vy = -590;
          p.onGround = false;
          void toneAudio.playJump();
        }
        inputRef.current.jumpQueued = false;

        // Gravity
        p.vy += 1450 * dt;
        if (p.vy > 820) p.vy = 820;

        // Horizontal movement
        p.x += p.vx * dt;
        if (p.x < 16) p.x = 16;
        if (p.x > world.worldWidth - p.w - 16) p.x = world.worldWidth - p.w - 16;

        // Vertical movement + platform collisions
        const prevY = p.y;
        p.y += p.vy * dt;
        p.onGround = false;

        for (const plat of world.platforms) {
          const horizOverlap = p.x + p.w > plat.x + 4 && p.x < plat.x + plat.w - 4;
          if (horizOverlap && p.vy >= 0) {
            const prevBottom = prevY + p.h;
            const currBottom = p.y + p.h;
            if (prevBottom <= plat.y + 10 && currBottom >= plat.y) {
              p.y = plat.y - p.h;
              p.vy = 0;
              p.onGround = true;
            }
          }
        }

        // Kotak Prasasti (?) headbutt or touch collision
        for (const box of world.boxes) {
          if (box.bounceOffset > 0) {
            box.bounceOffset = Math.max(0, box.bounceOffset - 90 * dt);
          }

          const overlapX = p.x + p.w > box.x && p.x < box.x + box.w;
          const overlapY = p.y + p.h > box.y && p.y < box.y + box.h;
          if (overlapX && overlapY) {
            // Headbutt from below
            if (p.vy < 0 && prevY >= box.y + box.h - 14) {
              p.y = box.y + box.h;
              p.vy = 90;
              box.bounceOffset = 12;
              if (!box.answered) {
                void toneAudio.playPrasasti();
                spawnParticles(box.x + box.w / 2, box.y, '#F59E0B', 14);
                inputRef.current.left = false;
                inputRef.current.right = false;
                inputRef.current.pointerWalkDir = 0;
                setActiveQuestionIdx(box.questionIndex);
              }
            } else if (p.vy >= 0 && prevY + p.h <= box.y + 12) {
              // Stand on top of box
              p.y = box.y - p.h;
              p.vy = 0;
              p.onGround = true;
            } else if (!box.answered && p.y < box.y + box.h && p.y + p.h > box.y) {
              // Side bump also triggers unanswered prasasti for smooth accessibility
              void toneAudio.playPrasasti();
              box.bounceOffset = 10;
              spawnParticles(box.x + box.w / 2, box.y + 10, '#F59E0B', 12);
              inputRef.current.left = false;
              inputRef.current.right = false;
              inputRef.current.pointerWalkDir = 0;
              setActiveQuestionIdx(box.questionIndex);
            }
          }
        }

        // Collect Gems
        for (const gem of world.gems) {
          if (gem.collected) continue;
          const dx = p.x + p.w / 2 - (gem.x + 12);
          const dy = p.y + p.h / 2 - (gem.y + 12);
          if (Math.hypot(dx, dy) < 32) {
            gem.collected = true;
            setGemScore((s) => s + 10);
            void toneAudio.playGem();
            spawnParticles(gem.x + 12, gem.y + 12, '#38BDF8', 10);
          }
        }

        // Enemies patrol & stomp
        if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);

        for (const enemy of world.enemies) {
          if (!enemy.alive) continue;
          enemy.x += enemy.vx * dt;
          if (enemy.x <= enemy.minX) {
            enemy.x = enemy.minX;
            enemy.vx = Math.abs(enemy.vx);
          } else if (enemy.x >= enemy.maxX) {
            enemy.x = enemy.maxX;
            enemy.vx = -Math.abs(enemy.vx);
          }

          const hitX = p.x + p.w - 4 > enemy.x && p.x + 4 < enemy.x + enemy.w;
          const hitY = p.y + p.h > enemy.y && p.y < enemy.y + enemy.h;
          if (hitX && hitY) {
            if (p.vy > 0 && prevY + p.h <= enemy.y + 16) {
              enemy.alive = false;
              p.vy = -380;
              setGemScore((s) => s + 20);
              void toneAudio.playStomp();
              spawnParticles(enemy.x + enemy.w / 2, enemy.y + 10, '#EF4444', 12);
            } else if (p.invulnTimer <= 0) {
              p.invulnTimer = 1.6;
              p.vy = -260;
              void toneAudio.playHurt();
              spawnParticles(p.x + p.w / 2, p.y + p.h / 2, '#DC2626', 10);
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

        // Finish Flag check
        if (p.x + p.w >= world.flagX && p.x <= world.flagX + 48) {
          if (answersRef.current.length >= totalQuestions) {
            finalizeExam('Selamat! Kamu berhasil menyelesaikan seluruh Kotak Prasasti hingga garis finis.');
          }
        }

        // Update particles
        world.particles = world.particles
          .map((pt) => ({
            ...pt,
            x: pt.x + pt.vx * dt,
            y: pt.y + pt.vy * dt,
            vy: pt.vy + 450 * dt,
            life: pt.life - dt,
          }))
          .filter((pt) => pt.life > 0);

        // Smooth camera follow
        const targetCam = Math.max(0, Math.min(world.worldWidth - viewW, p.x - viewW * 0.36));
        world.cameraX += (targetCam - world.cameraX) * Math.min(1, dt * 8);
      }

      // === RENDER SCENE ===
      const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
      skyGrad.addColorStop(0, '#D8F3DC');
      skyGrad.addColorStop(0.65, '#FDF6E3');
      skyGrad.addColorStop(1, '#FDE68A');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, viewW, viewH);

      const camX = world.cameraX;

      // Sun
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(viewW - 110, 96, 36, 0, Math.PI * 2);
      ctx.fill();

      // Parallax Hills
      ctx.fillStyle = '#95D5B2';
      for (let hx = -200; hx < world.worldWidth; hx += 420) {
        const sx = hx - camX * 0.3;
        ctx.beginPath();
        ctx.arc(sx + 200, world.groundY + verticalOffset + 20, 230, Math.PI, 0);
        ctx.fill();
      }
      ctx.fillStyle = '#52B788';
      for (let hx = -120; hx < world.worldWidth; hx += 360) {
        const sx = hx - camX * 0.55;
        ctx.beginPath();
        ctx.arc(sx + 160, world.groundY + verticalOffset + 30, 165, Math.PI, 0);
        ctx.fill();
      }

      ctx.save();
      ctx.translate(-camX, verticalOffset);

      // Platforms & Ground
      for (const plat of world.platforms) {
        if (plat.isGround) {
          ctx.fillStyle = '#1B4332';
          ctx.fillRect(plat.x, plat.y, plat.w, viewH - plat.y + 200);
          ctx.fillStyle = '#40916C';
          ctx.fillRect(plat.x, plat.y, plat.w, 14);
        } else {
          ctx.fillStyle = '#2D6A4F';
          ctx.beginPath();
          ctx.roundRect(plat.x, plat.y, plat.w, plat.h, 6);
          ctx.fill();
          ctx.fillStyle = '#74C69D';
          ctx.fillRect(plat.x + 4, plat.y + 3, plat.w - 8, 5);
        }
      }

      // Kotak Prasasti (?)
      for (const box of world.boxes) {
        const by = box.y - box.bounceOffset;
        if (!box.answered) {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
          ctx.beginPath();
          ctx.roundRect(box.x - 5, by - 5, box.w + 10, box.h + 10, 12);
          ctx.fill();
        }
        ctx.fillStyle = box.answered ? '#9CA3AF' : '#F59E0B';
        ctx.strokeStyle = box.answered ? '#4B5563' : '#78350F';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(box.x, by, box.w, box.h, 8);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = box.answered ? '#E5E7EB' : '#1B4332';
        ctx.font = 'bold 24px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(box.answered ? '✓' : '?', box.x + box.w / 2, by + box.h / 2 + 1);
      }

      // Gems
      for (const gem of world.gems) {
        if (gem.collected) continue;
        const bob = Math.sin(now * 0.005 + gem.x) * 4;
        const gx = gem.x + 12;
        const gy = gem.y + 12 + bob;
        ctx.fillStyle = '#38BDF8';
        ctx.strokeStyle = '#0369A1';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(gx, gy - 12);
        ctx.lineTo(gx + 11, gy);
        ctx.lineTo(gx, gy + 12);
        ctx.lineTo(gx - 11, gy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Enemies
      for (const enemy of world.enemies) {
        if (!enemy.alive) continue;
        ctx.fillStyle = '#991B1B';
        ctx.beginPath();
        ctx.roundRect(enemy.x, enemy.y + 8, enemy.w, enemy.h - 8, 10);
        ctx.fill();
        ctx.fillStyle = '#FEE2E2';
        ctx.beginPath();
        ctx.arc(enemy.x + 11, enemy.y + 18, 3.5, 0, Math.PI * 2);
        ctx.arc(enemy.x + enemy.w - 11, enemy.y + 18, 3.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#111827';
        ctx.beginPath();
        ctx.arc(enemy.x + 11, enemy.y + 18, 1.8, 0, Math.PI * 2);
        ctx.arc(enemy.x + enemy.w - 11, enemy.y + 18, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Finish Flag
      const allAnswered = answersRef.current.length >= totalQuestions;
      ctx.fillStyle = '#FDF6E3';
      ctx.fillRect(world.flagX, world.groundY - 120, 6, 120);
      ctx.fillStyle = allAnswered ? '#10B981' : '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(world.flagX + 6, world.groundY - 118);
      ctx.lineTo(world.flagX + 58, world.groundY - 96);
      ctx.lineTo(world.flagX + 6, world.groundY - 74);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#1B4332';
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(allAnswered ? 'FINIS SIAP!' : 'FINIS', world.flagX + 16, world.groundY - 130);

      // Player Character
      const p = world.player;
      const charMeta = CHARACTER_META[student.character];
      const blinkHide = p.invulnTimer > 0 && Math.floor(p.invulnTimer * 12) % 2 === 0;
      if (!blinkHide) {
        ctx.save();
        ctx.translate(p.x + p.w / 2, p.y + p.h / 2);
        if (p.facing < 0) ctx.scale(-1, 1);

        // Backpack
        ctx.fillStyle = '#92400E';
        ctx.beginPath();
        ctx.roundRect(-18, -4, 10, 20, 4);
        ctx.fill();

        // Body
        ctx.fillStyle = charMeta.primary;
        ctx.beginPath();
        ctx.roundRect(-12, -6, 24, 24, 6);
        ctx.fill();

        // Belt
        ctx.fillStyle = charMeta.secondary;
        ctx.fillRect(-12, 5, 24, 4);

        // Legs
        const walkSwing = p.onGround && Math.abs(p.vx) > 10 ? Math.sin(now * 0.018) * 5 : 0;
        ctx.fillStyle = '#1B4332';
        ctx.fillRect(-9 + walkSwing, 18, 7, 9);
        ctx.fillRect(2 - walkSwing, 18, 7, 9);

        // Head
        ctx.fillStyle = '#FCD5B5';
        ctx.beginPath();
        ctx.arc(0, -14, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1B4332';
        ctx.beginPath();
        ctx.arc(5, -15, 2, 0, Math.PI * 2);
        ctx.fill();

        // Hat
        ctx.fillStyle = charMeta.hatColor;
        ctx.beginPath();
        ctx.ellipse(0, -23, 15, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = charMeta.secondary;
        ctx.beginPath();
        ctx.arc(0, -23, 9, Math.PI, 0);
        ctx.fill();

        ctx.restore();
      }

      // Particles
      for (const pt of world.particles) {
        ctx.globalAlpha = Math.max(0, pt.life * 1.8);
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.restore();

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [finalizeExam, student.character, totalQuestions]);

  // Direct Canvas Mouse & Touch Controls
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activeQuestionIdx !== null || paused) return;
    if (e.pointerType === 'touch') setIsTouchMode(true);

    const world = worldRef.current;
    if (!world) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const viewH = window.innerHeight;
    const verticalOffset = Math.max(0, viewH - 540);
    const playerScreenX = world.player.x + world.player.w / 2 - world.cameraX;
    const playerScreenY = world.player.y + verticalOffset;

    const now = Date.now();
    if (now - lastTapTimeRef.current < 280) {
      inputRef.current.jumpQueued = true;
    }
    lastTapTimeRef.current = now;

    if (clickY < playerScreenY - 24) {
      inputRef.current.jumpQueued = true;
    }

    if (clickX < playerScreenX - 20) {
      inputRef.current.pointerWalkDir = -1;
    } else if (clickX > playerScreenX + 20) {
      inputRef.current.pointerWalkDir = 1;
    }

    if (e.pointerType === 'touch') {
      touchStartYRef.current = e.clientY;
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'touch' && touchStartYRef.current !== null) {
      if (touchStartYRef.current - e.clientY > 36) {
        inputRef.current.jumpQueued = true;
        touchStartYRef.current = e.clientY;
      }
    }
  };

  const handleCanvasPointerUp = () => {
    inputRef.current.pointerWalkDir = 0;
    touchStartYRef.current = null;
  };

  const handleCanvasWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    if (e.deltaY < -10) {
      inputRef.current.jumpQueued = true;
    }
  };

  const handleQuestionComplete = (record: AnsweredRecord) => {
    if (worldRef.current && activeQuestionIdx !== null) {
      const targetBox = worldRef.current.boxes.find((b) => b.questionIndex === activeQuestionIdx);
      if (targetBox) targetBox.answered = true;
    }

    const updated = [...answersRef.current, record];
    setAnswers(updated);
    setActiveQuestionIdx(null);

    if (updated.length >= totalQuestions) {
      onNotify(
        'success',
        'Semua Prasasti Terjawab!',
        'Menuju bendera finis hijau di ujung jalur atau tekan tombol Selesaikan di HUD.'
      );
    }
  };

  const answeredCount = answers.length;
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const estimatedScore =
    totalQuestions > 0 ? Math.round((correctSoFar / totalQuestions) * 100) : 0;
  const isTimeCritical = secondsLeft <= 60;

  return (
    <div className="fixed inset-0 z-[70] bg-[#1B4332] overflow-hidden select-none">
      {/* Canvas Arena */}
      <canvas
        ref={canvasRef}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        onWheel={handleCanvasWheel}
        className="block w-full h-full touch-none cursor-crosshair"
      />

      {/* Top Hover Trigger Zone when HUD is auto-hidden */}
      <div
        onMouseEnter={() => setHudHoverOpen(true)}
        onMouseLeave={() => setHudHoverOpen(false)}
        className="fixed top-0 inset-x-0 z-20 pointer-events-none"
      >
        {/* Mini HUD Toggle Pill when hidden */}
        {hudHidden && !hudHoverOpen && (
          <div className="flex justify-center pt-2 pointer-events-auto">
            <button
              type="button"
              onClick={() => setHudHidden(false)}
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg border transition-colors ${
                isTimeCritical
                  ? 'bg-red-700 text-white border-red-400 animate-pulse'
                  : 'bg-[#1B4332]/90 text-[#FDF6E3] border-[#F59E0B]/60'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Tampilkan HUD</span>
              <span className="font-mono tabular-nums">⏳ {formatTimeMMSS(secondsLeft)}</span>
              <span className="tabular-nums">· {answeredCount}/{totalQuestions}</span>
            </button>
          </div>
        )}

        {/* Main HUD Bar */}
        {(!hudHidden || hudHoverOpen) && (
          <header className="m-2 sm:m-3 px-3 sm:px-4 py-2.5 rounded-2xl bg-[#1B4332]/92 backdrop-blur-md text-[#FDF6E3] border border-[#F59E0B]/35 shadow-xl pointer-events-auto">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Left: Student & Package */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#F59E0B] text-[#1B4332] text-xs font-bold shrink-0">
                  {examPackage.code}
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate">
                    {student.name} <span className="font-normal opacity-80">({student.className})</span>
                  </p>
                  <p className="text-[11px] text-[#FDE68A] inline-flex items-center gap-1">
                    {isTouchMode ? (
                      <>
                        <Smartphone className="w-3 h-3" /> 📱 Mode Sentuh & Panah Layar
                      </>
                    ) : (
                      <>
                        <Monitor className="w-3 h-3" /> 🖥️ Mode Mouse & Keyboard
                      </>
                    )}
                  </p>
                </div>
              </div>

              {/* Center: Stats & Countdown */}
              <div className="flex items-center gap-3 sm:gap-4 text-xs font-semibold tabular-nums">
                <span className="inline-flex items-center gap-1" title="Nyawa">
                  <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                  {lives}
                </span>
                <span>
                  Soal: <strong>{answeredCount}/{totalQuestions}</strong>
                </span>
                <span className="hidden sm:inline">
                  Est. Nilai: <strong className="text-[#FDE68A]">{estimatedScore}</strong>
                </span>
                <span className="hidden md:inline text-sky-300">
                  Permata: {gemScore}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-lg font-mono font-bold tabular-nums border ${
                    isTimeCritical
                      ? 'bg-red-600 text-white border-red-300 animate-pulse'
                      : 'bg-white/10 text-[#FDF6E3] border-white/20'
                  }`}
                >
                  ⏳ {formatTimeMMSS(secondsLeft)}
                </span>
              </div>

              {/* Right: Audio, Pause, Finish, Auto-hide */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMuted(toneAudio.toggleMute())}
                  aria-label={muted ? 'Aktifkan suara' : 'Bisukan suara'}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Lanjutkan game' : 'Jeda game'}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setHudHidden(true)}
                  title="Sembunyikan HUD otomatis"
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <EyeOff className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => finalizeExam()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] text-xs font-bold transition-colors"
                >
                  <Flag className="w-3.5 h-3.5" />
                  Selesaikan
                </button>
              </div>
            </div>
          </header>
        )}
      </div>

      {/* On-Screen Adaptive Arrow & Jump Controls */}
      <div className="fixed bottom-4 inset-x-4 z-20 flex items-end justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 pointer-events-auto">
          <button
            type="button"
            aria-label="Jalan ke kiri"
            onTouchStart={(e) => {
              e.preventDefault();
              setIsTouchMode(true);
              inputRef.current.left = true;
            }}
            onTouchEnd={() => (inputRef.current.left = false)}
            onTouchCancel={() => (inputRef.current.left = false)}
            onMouseDown={() => (inputRef.current.left = true)}
            onMouseUp={() => (inputRef.current.left = false)}
            onMouseLeave={() => (inputRef.current.left = false)}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/70 shadow-lg flex items-center justify-center touch-none select-none"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>

          <button
            type="button"
            aria-label="Jalan ke kanan"
            onTouchStart={(e) => {
              e.preventDefault();
              setIsTouchMode(true);
              inputRef.current.right = true;
            }}
            onTouchEnd={() => (inputRef.current.right = false)}
            onTouchCancel={() => (inputRef.current.right = false)}
            onMouseDown={() => (inputRef.current.right = true)}
            onMouseUp={() => (inputRef.current.right = false)}
            onMouseLeave={() => (inputRef.current.right = false)}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/85 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/70 shadow-lg flex items-center justify-center touch-none select-none"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>

        <button
          type="button"
          onTouchStart={(e) => {
            e.preventDefault();
            setIsTouchMode(true);
            inputRef.current.jumpQueued = true;
          }}
          onMouseDown={() => {
            inputRef.current.jumpQueued = true;
          }}
          className="pointer-events-auto px-6 h-14 sm:h-16 rounded-2xl bg-[#F59E0B]/95 hover:bg-[#F59E0B] active:scale-95 text-[#1B4332] font-display font-bold text-sm sm:text-base border-2 border-[#1B4332] shadow-lg inline-flex items-center gap-1.5 touch-none select-none"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          LOMPAT
        </button>
      </div>

      {/* Pause Overlay */}
      {paused && activeQuestionIdx === null && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#081C15]/70 backdrop-blur-sm p-4">
          <div className="bg-[#FDF6E3] rounded-2xl border border-[#1B4332]/20 p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#1B4332]">Ekspedisi Dijeda</h3>
            <p className="text-sm text-[#1B4332]/80">
              Sundul Kotak Prasasti (?) untuk menjawab soal HOTS dan capai bendera finis setelah semua soal selesai.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full py-2.5 rounded-xl bg-[#1B4332] text-[#FDF6E3] font-bold text-sm hover:bg-[#143326]"
              >
                Lanjutkan Bermain
              </button>
              <button
                type="button"
                onClick={() => finalizeExam('Ujian diselesaikan oleh peserta.')}
                className="w-full py-2.5 rounded-xl bg-[#F59E0B] text-[#1B4332] font-bold text-sm hover:bg-[#D97706]"
              >
                Kumpulkan & Lihat Hasil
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
