import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ArrowUp,
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Flag,
  Heart,
  Monitor,
  Music,
  Pause,
  Play,
  Smartphone,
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
  createExplorerModel,
  createFinishMonumentModel,
  createGemModel,
  createMonsterModel,
  createPrasastiBoxModel,
  ExplorerRig,
  FinishRig,
  MonsterRig,
  MonsterVariant,
  populateJungleScenery,
  PrasastiRig,
} from '../game3d/models';
import {
  createContactShadowTexture,
  createGrassPathTexture,
  createNumberBadgeTexture,
  createStonePlatformTexture,
  detectSoftwareWebGL,
} from '../game3d/textures';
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

type CameraPreset = 'angled' | 'side' | 'close';

interface PlatformDef {
  x: number;
  yTop: number;
  w: number;
  thickness: number;
}

interface PrasastiBoxState {
  id: string;
  x: number;
  yCenter: number;
  size: number;
  questionIndex: number;
  answered: boolean;
  bounceOffset: number;
  rig?: PrasastiRig;
}

interface GemState {
  id: string;
  x: number;
  y: number;
  collected: boolean;
  mesh?: THREE.Group;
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
  rig?: MonsterRig;
  shadowMesh?: THREE.Mesh;
}

interface Particle3D {
  mesh: THREE.Mesh;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  active: boolean;
}

const CAMERA_PRESET_LABELS: Record<CameraPreset, string> = {
  angled: 'Sudut 3D',
  side: 'Samping',
  close: 'Dekat',
};

const MONSTER_VARIANTS: MonsterVariant[] = ['trex', 'raptor', 'triceratops', 'golem'];

// Pre-allocated math helpers (zero GC inside animation loop)
const _projVec = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();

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

export const PlatformerGame: React.FC<PlatformerGameProps> = ({
  student,
  examPackage,
  settings,
  onFinishExam,
  onNotify,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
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
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(() => toneAudio.isBgmEnabled());
  const [hudHidden, setHudHidden] = useState<boolean>(false);
  const [hudHoverOpen, setHudHoverOpen] = useState<boolean>(false);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('angled');
  const [isTouchMode, setIsTouchMode] = useState<boolean>(() =>
    typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)
  );

  const answersRef = useRef<AnsweredRecord[]>([]);
  answersRef.current = answers;
  const pausedRef = useRef<boolean>(paused);
  pausedRef.current = paused;
  const activeQuestionIdxRef = useRef<number | null>(activeQuestionIdx);
  activeQuestionIdxRef.current = activeQuestionIdx;
  const cameraPresetRef = useRef<CameraPreset>(cameraPreset);
  cameraPresetRef.current = cameraPreset;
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
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const maxAnisoRef = useRef<number>(1);

  const worldRef = useRef<{
    worldWidth: number;
    platforms: PlatformDef[];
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
      facing: 1 | -1;
      invulnTimer: number;
    };
    cameraX: number;
    finishRig?: FinishRig;
    playerRig?: ExplorerRig;
    playerShadow?: THREE.Mesh;
    particles: Particle3D[];
  } | null>(null);

  if (!worldRef.current) {
    const segmentGap = totalQuestions > 15 ? 7.2 : 9.4;
    const worldWidth = Math.max(42, 12 + totalQuestions * segmentGap + 12);
    const platforms: PlatformDef[] = [];
    const boxes: PrasastiBoxState[] = [];
    const gems: GemState[] = [];
    const enemies: EnemyState[] = [];

    for (let i = 0; i < totalQuestions; i++) {
      const baseX = 9.0 + i * segmentGap;

      // Stepped ancient stone platforms
      platforms.push({
        x: baseX - 1.5,
        yTop: 1.65,
        w: 3.1,
        thickness: 0.42,
      });
      platforms.push({
        x: baseX + segmentGap * 0.36,
        yTop: 2.75,
        w: 2.4,
        thickness: 0.42,
      });

      // Kotak Prasasti (?) easily headbutted from ground or stepped onto from platform
      boxes.push({
        id: `box-${i}`,
        x: baseX + 0.3,
        yCenter: 3.15,
        size: 1.05,
        questionIndex: i,
        answered: false,
        bounceOffset: 0,
      });

      // Collectibles
      gems.push({ id: `gem-a-${i}`, x: baseX - 0.5, y: 2.35, collected: false });
      gems.push({
        id: `gem-b-${i}`,
        x: baseX + segmentGap * 0.46,
        y: 3.55,
        collected: false,
      });

      // Patrolling Monster Enemy (T-Rex, Velociraptor, Triceratops, Stone Golem)
      const variant = MONSTER_VARIANTS[i % MONSTER_VARIANTS.length];
      const baseSpeed = variant === 'raptor' ? 3.2 : variant === 'trex' ? 2.4 : variant === 'triceratops' ? 2.1 : 1.75;
      const halfW = variant === 'trex' ? 0.62 : variant === 'triceratops' ? 0.65 : 0.5;
      const height = variant === 'trex' ? 1.65 : variant === 'golem' ? 1.35 : 1.25;

      enemies.push({
        id: `enemy-${i}`,
        variant,
        x: baseX + segmentGap * 0.52,
        minX: baseX + segmentGap * 0.26,
        maxX: baseX + segmentGap - 1.4,
        vx: i % 2 === 0 ? baseSpeed : -baseSpeed,
        halfW,
        height,
        alive: true,
        squashTimer: 0,
      });
    }

    const flagX = 11.5 + totalQuestions * segmentGap;

    worldRef.current = {
      worldWidth,
      platforms,
      boxes,
      gems,
      enemies,
      flagX,
      player: {
        x: 2.4,
        y: 0,
        h: 1.65,
        halfW: 0.4,
        vx: 0,
        vy: 0,
        onGround: true,
        facing: 1,
        invulnTimer: 0,
      },
      cameraX: 2.4,
      particles: [],
    };
  }

  const finalizeExam = useCallback(
    (reason?: string) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      toneAudio.stopBgm();
      void toneAudio.playFinish();

      const currentAnswers = answersRef.current;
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
    [examPackage, onFinishExam, onNotify, sessionQuestions, settings.kkm, student, totalExamSeconds]
  );

  // Countdown Timer & Hard Cutoff Enforcement
  useEffect(() => {
    const timer = setInterval(() => {
      if (finishedRef.current) return;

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

  // Chiptune Platformer BGM Lifecycle (Start, Unlock, Duck on Question, Pause, Stop)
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
    toneAudio.setBgmDucked(activeQuestionIdx !== null);
  }, [activeQuestionIdx]);

  useEffect(() => {
    if (paused) {
      toneAudio.pauseBgm();
    } else if (bgmEnabled && !muted && !finishedRef.current) {
      void toneAudio.startBgm();
    }
  }, [paused, bgmEnabled, muted]);

  // Three.js 3D Arena Setup & Physics Loop
  useEffect(() => {
    const mount = mountRef.current;
    const world = worldRef.current;
    if (!mount || !world) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    mount.appendChild(renderer.domElement);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    maxAnisoRef.current = maxAniso;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xd8f3dc);
    scene.fog = new THREE.FogExp2(0xd8f3dc, 0.016);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      160
    );
    camera.position.set(world.player.x + 2.2, 4.3, 10.6);
    cameraRef.current = camera;

    // 3-Point Warm Sun + Cool Sky/Jungle Hemisphere Rig
    const hemiLight = new THREE.HemisphereLight(0xe9f5db, 0x1b4332, 0.9);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    sunLight.position.set(world.player.x + 10, 18, 12);
    sunLight.target.position.set(world.player.x, 0, 0);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.left = -18;
    sunLight.shadow.camera.right = 18;
    sunLight.shadow.camera.top = 14;
    sunLight.shadow.camera.bottom = -14;
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 48;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight, sunLight.target);

    const rimLight = new THREE.DirectionalLight(0x95d5b2, 0.55);
    rimLight.position.set(-10, 8, -10);
    scene.add(rimLight);

    // Extended Ground Terrain (no floating wall edges)
    const groundTex = createGrassPathTexture(maxAniso);
    groundTex.repeat.set(Math.ceil((world.worldWidth + 60) / 7), 5);
    const groundGeo = new THREE.PlaneGeometry(world.worldWidth + 60, 48);
    const groundMat = new THREE.MeshStandardMaterial({
      map: groundTex,
      roughness: 0.92,
      metalness: 0.02,
    });
    const groundMesh = new THREE.Mesh(groundGeo, groundMat);
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.set(world.worldWidth / 2, 0, -2);
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Stone Edge Curb bordering trail
    const curbGeo = new THREE.BoxGeometry(world.worldWidth + 24, 0.22, 0.35);
    const curbMat = new THREE.MeshStandardMaterial({
      color: 0x52796f,
      roughness: 0.88,
      metalness: 0.05,
    });
    const frontCurb = new THREE.Mesh(curbGeo, curbMat);
    frontCurb.position.set(world.worldWidth / 2, 0.05, 1.5);
    frontCurb.receiveShadow = true;
    const backCurb = new THREE.Mesh(curbGeo, curbMat);
    backCurb.position.set(world.worldWidth / 2, 0.05, -1.5);
    backCurb.receiveShadow = true;
    scene.add(frontCurb, backCurb);

    // Scenery Trees, Rocks & Distant Ridges
    const disposeScenery = populateJungleScenery(scene, -10, world.worldWidth + 16);

    // Elevated Stone Platforms
    const platTex = createStonePlatformTexture(maxAniso);
    const platMat = new THREE.MeshStandardMaterial({
      map: platTex,
      roughness: 0.78,
      metalness: 0.08,
    });
    for (const plat of world.platforms) {
      const geo = new THREE.BoxGeometry(plat.w, plat.thickness, 1.8);
      const mesh = new THREE.Mesh(geo, platMat);
      mesh.position.set(plat.x + plat.w / 2, plat.yTop - plat.thickness / 2, 0);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
    }

    // Kotak Prasasti (?) 3D Models
    for (const box of world.boxes) {
      const rig = createPrasastiBoxModel(box.questionIndex + 1, box.answered, maxAniso);
      rig.group.position.set(box.x, box.yCenter, 0);
      box.rig = rig;
      scene.add(rig.group);
    }

    // 3D Gems
    for (const gem of world.gems) {
      const gemMesh = createGemModel(isSoftwareGl);
      gemMesh.position.set(gem.x, gem.y, 0);
      gemMesh.visible = !gem.collected;
      gem.mesh = gemMesh;
      scene.add(gemMesh);
    }

    // Contact Shadow Texture shared by player & monsters
    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    });
    const shadowGeo = new THREE.PlaneGeometry(1.3, 1.0);

    // 3D Monster Enemies (T-Rex, Velociraptor, Triceratops, Stone Golem)
    for (const enemy of world.enemies) {
      const rig = createMonsterModel(enemy.variant, maxAniso);
      rig.group.position.set(enemy.x, 0, 0);
      rig.group.rotation.y = enemy.vx >= 0 ? 0.22 : Math.PI - 0.22;
      rig.group.visible = enemy.alive;
      enemy.rig = rig;
      scene.add(rig.group);

      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.rotation.x = -Math.PI / 2;
      shadowMesh.scale.set(enemy.variant === 'trex' ? 1.55 : 1.35, 1.15, 1);
      shadowMesh.position.set(enemy.x, 0.02, 0);
      shadowMesh.visible = enemy.alive;
      enemy.shadowMesh = shadowMesh;
      scene.add(shadowMesh);
    }

    // 3D Finish Temple & Banner
    const finishRig = createFinishMonumentModel();
    finishRig.group.position.set(world.flagX, 0, 0);
    world.finishRig = finishRig;
    scene.add(finishRig.group);

    // 3D Explorer Hero
    const playerRig = createExplorerModel(student.character);
    playerRig.group.position.set(world.player.x, world.player.y, 0);
    playerRig.group.rotation.y = 0.24;
    world.playerRig = playerRig;
    scene.add(playerRig.group);

    const playerShadow = new THREE.Mesh(shadowGeo, shadowMat);
    playerShadow.rotation.x = -Math.PI / 2;
    playerShadow.position.set(world.player.x, 0.02, 0);
    world.playerShadow = playerShadow;
    scene.add(playerShadow);

    // Pooled 3D Particles (zero GC burst pool)
    const particleGeo = new THREE.OctahedronGeometry(0.14, 0);
    const particlePool: Particle3D[] = [];
    for (let i = 0; i < 48; i++) {
      const pMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
      const pMesh = new THREE.Mesh(particleGeo, pMat);
      pMesh.visible = false;
      scene.add(pMesh);
      particlePool.push({ mesh: pMesh, vx: 0, vy: 0, vz: 0, life: 0, active: false });
    }
    world.particles = particlePool;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const spawnParticles = (x: number, y: number, colorHex: number, count = 12) => {
      let spawned = 0;
      for (const pt of world.particles) {
        if (!pt.active) {
          pt.active = true;
          pt.life = 0.55;
          pt.vx = (Math.random() - 0.5) * 6.0;
          pt.vy = Math.random() * 5.2 + 1.8;
          pt.vz = (Math.random() - 0.5) * 4.5;
          pt.mesh.position.set(x, y, 0);
          pt.mesh.scale.setScalar(1);
          (pt.mesh.material as THREE.MeshBasicMaterial).color.setHex(colorHex);
          pt.mesh.visible = true;
          spawned++;
          if (spawned >= count) break;
        }
      }
    };

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let disposed = false;
    let frameId = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.045);
      const elapsed = clock.elapsedTime;
      const p = world.player;

      // Update game physics when active
      if (!pausedRef.current && activeQuestionIdxRef.current === null && !finishedRef.current) {
        const moveSpeed = 7.1;
        const moveDir =
          (inputRef.current.right ? 1 : 0) -
          (inputRef.current.left ? 1 : 0) +
          inputRef.current.pointerWalkDir;
        const clampedDir = Math.max(-1, Math.min(1, moveDir));

        p.vx = clampedDir * moveSpeed;
        if (clampedDir !== 0) p.facing = clampedDir > 0 ? 1 : -1;

        if (inputRef.current.jumpQueued && p.onGround) {
          p.vy = 13.4;
          p.onGround = false;
          void toneAudio.playJump();
        }
        inputRef.current.jumpQueued = false;

        // Gravity (Y-up in Three.js)
        p.vy -= 28.5 * dt;
        if (p.vy < -22) p.vy = -22;

        // Horizontal bounds
        p.x += p.vx * dt;
        if (p.x < 1.0) p.x = 1.0;
        if (p.x > world.worldWidth - 1.0) p.x = world.worldWidth - 1.0;

        // Vertical movement & ground/platform landings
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

        // Kotak Prasasti (?) collision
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
            // Headbutt from below
            if (p.vy > 0 && prevY + p.h <= boxBottom + 0.35) {
              p.y = boxBottom - p.h;
              p.vy = -2.2;
              box.bounceOffset = 0.32;
              if (!box.answered) {
                void toneAudio.playPrasasti();
                spawnParticles(box.x, boxTop + 0.2, 0xf59e0b, 14);
                inputRef.current.left = false;
                inputRef.current.right = false;
                inputRef.current.pointerWalkDir = 0;
                setActiveQuestionIdx(box.questionIndex);
              }
            } else if (p.vy <= 0 && prevY >= boxTop - 0.28) {
              // Stand cleanly on top of box
              p.y = boxTop;
              p.vy = 0;
              p.onGround = true;
            } else if (!box.answered) {
              // Side bump accessibility trigger
              void toneAudio.playPrasasti();
              box.bounceOffset = 0.28;
              spawnParticles(box.x, box.yCenter, 0xf59e0b, 12);
              inputRef.current.left = false;
              inputRef.current.right = false;
              inputRef.current.pointerWalkDir = 0;
              setActiveQuestionIdx(box.questionIndex);
            }
          }
        }

        // Collect 3D Gems
        for (const gem of world.gems) {
          if (gem.collected) continue;
          const dx = p.x - gem.x;
          const dy = p.y + p.h * 0.5 - gem.y;
          if (Math.hypot(dx, dy) < 0.85) {
            gem.collected = true;
            if (gem.mesh) gem.mesh.visible = false;
            setGemScore((s) => s + 10);
            void toneAudio.playGem();
            spawnParticles(gem.x, gem.y, 0x38bdf8, 10);
          }
        }

        // Monster Enemies Patrol & Stomp Combat
        if (p.invulnTimer > 0) p.invulnTimer = Math.max(0, p.invulnTimer - dt);

        for (const enemy of world.enemies) {
          if (!enemy.alive) {
            if (enemy.squashTimer > 0) {
              enemy.squashTimer = Math.max(0, enemy.squashTimer - dt);
              if (enemy.rig) {
                enemy.rig.group.scale.y = 0.2 + enemy.squashTimer * 0.5;
                if (enemy.squashTimer <= 0) {
                  enemy.rig.group.visible = false;
                  if (enemy.shadowMesh) enemy.shadowMesh.visible = false;
                }
              }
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
            // Stomp from above
            if (p.vy < 0 && prevY >= enemy.height - 0.68) {
              enemy.alive = false;
              enemy.squashTimer = 0.28;
              p.vy = 9.8;
              setGemScore((s) => s + 20);
              void toneAudio.playStomp();
              spawnParticles(enemy.x, enemy.height * 0.8, 0xef4444, 14);
            } else if (p.invulnTimer <= 0) {
              p.invulnTimer = 1.6;
              p.vy = 6.8;
              p.x = Math.max(1.0, Math.min(world.worldWidth - 1.0, p.x + (p.x < enemy.x ? -0.9 : 0.9)));
              void toneAudio.playHurt();
              spawnParticles(p.x, p.y + 0.9, 0xdc2626, 12);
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

        // Finish Monument Trigger
        if (Math.abs(p.x - world.flagX) < 1.35 && answersRef.current.length >= totalQuestions) {
          finalizeExam('Selamat! Kamu berhasil menyelesaikan seluruh Kotak Prasasti hingga finis 3D.');
        }
      }

      // === SYNC 3D SCENE TRANSFORMS & PROCEDURAL ANIMATION ===
      if (world.playerRig) {
        const rig = world.playerRig;
        rig.group.position.set(p.x, p.y, 0);

        const targetYaw = p.facing > 0 ? 0.24 : Math.PI - 0.24;
        rig.group.rotation.y = THREE.MathUtils.damp(rig.group.rotation.y, targetYaw, 14, dt);

        const blinkHide = p.invulnTimer > 0 && Math.floor(p.invulnTimer * 12) % 2 === 0;
        rig.group.visible = !blinkHide;

        const isMoving = Math.abs(p.vx) > 0.35;
        if (!p.onGround) {
          rig.leftLeg.rotation.z = 0.42;
          rig.rightLeg.rotation.z = -0.35;
          rig.leftArm.rotation.z = -0.85;
          rig.rightArm.rotation.z = 0.85;
        } else if (isMoving) {
          const swing = Math.sin(elapsed * 14) * 0.62;
          rig.leftLeg.rotation.z = swing;
          rig.rightLeg.rotation.z = -swing;
          rig.leftArm.rotation.z = -swing * 0.8;
          rig.rightArm.rotation.z = swing * 0.8;
          rig.bodyGroup.position.y = Math.abs(Math.sin(elapsed * 14)) * 0.07;
        } else {
          rig.leftLeg.rotation.z = THREE.MathUtils.damp(rig.leftLeg.rotation.z, 0, 12, dt);
          rig.rightLeg.rotation.z = THREE.MathUtils.damp(rig.rightLeg.rotation.z, 0, 12, dt);
          rig.leftArm.rotation.z = THREE.MathUtils.damp(rig.leftArm.rotation.z, 0, 12, dt);
          rig.rightArm.rotation.z = THREE.MathUtils.damp(rig.rightArm.rotation.z, 0, 12, dt);
          rig.bodyGroup.position.y = Math.sin(elapsed * 3) * 0.025;
        }
      }

      if (world.playerShadow) {
        world.playerShadow.position.set(p.x, 0.02, 0);
        const shadowScale = Math.max(0.45, 1.0 - p.y * 0.14);
        world.playerShadow.scale.setScalar(shadowScale);
      }

      // Animate Monster Rigs (T-Rex chomp, Raptor sprint, Triceratops charge, Golem stomp)
      for (let i = 0; i < world.enemies.length; i++) {
        const enemy = world.enemies[i];
        const rig = enemy.rig;
        if (!rig || !rig.group.visible) continue;

        rig.group.position.set(enemy.x, 0, 0);
        const targetYaw = enemy.vx >= 0 ? 0.24 : Math.PI - 0.24;
        rig.group.rotation.y = THREE.MathUtils.damp(rig.group.rotation.y, targetYaw, 10, dt);

        if (enemy.alive) {
          const phase = elapsed * (enemy.variant === 'raptor' ? 11 : 7.5) + i * 1.4;
          rig.leftLeg.rotation.z = Math.sin(phase) * 0.45;
          rig.rightLeg.rotation.z = -Math.sin(phase) * 0.45;
          rig.bodyGroup.position.y = Math.abs(Math.sin(phase)) * 0.06;

          if (rig.tailPivot) {
            rig.tailPivot.rotation.y = Math.sin(phase * 0.8) * 0.28;
          }
          if (rig.jawPivot) {
            rig.jawPivot.rotation.z = -0.1 - Math.max(0, Math.sin(elapsed * 4.2 + i)) * 0.36;
          }
        }
        if (enemy.shadowMesh && enemy.alive) {
          enemy.shadowMesh.position.set(enemy.x, 0.02, 0);
        }
      }

      // Animate Kotak Prasasti & Gems
      for (let i = 0; i < world.boxes.length; i++) {
        const box = world.boxes[i];
        if (!box.rig) continue;
        const bob = box.answered ? 0 : Math.sin(elapsed * 2.4 + i) * 0.06;
        box.rig.group.position.y = box.yCenter + box.bounceOffset + bob;
        box.rig.cubeMesh.rotation.y = box.answered ? 0 : Math.sin(elapsed * 1.1 + i) * 0.14;
      }

      for (let i = 0; i < world.gems.length; i++) {
        const gem = world.gems[i];
        if (!gem.mesh || gem.collected) continue;
        gem.mesh.rotation.y = elapsed * 2.2 + i;
        gem.mesh.position.y = gem.y + Math.sin(elapsed * 3.2 + i) * 0.14;
      }

      // Animate Finish Banner & Beacon
      if (world.finishRig) {
        const allDone = answersRef.current.length >= totalQuestions;
        world.finishRig.bannerMaterial.color.setHex(allDone ? 0x10b981 : 0xf59e0b);
        world.finishRig.beaconMaterial.color.setHex(allDone ? 0x10b981 : 0xf59e0b);
        world.finishRig.beaconMaterial.emissive.setHex(allDone ? 0x059669 : 0xd97706);
        world.finishRig.beaconMesh.rotation.y = elapsed * 2.0;
        world.finishRig.beaconMesh.position.y = 4.82 + Math.sin(elapsed * 3.0) * 0.1;

        world.finishRig.bannerSegments.forEach((seg, idx) => {
          seg.position.z = Math.sin(elapsed * 5.5 - idx * 0.8) * 0.09;
        });
      }

      // Update pooled 3D particles
      for (const pt of world.particles) {
        if (!pt.active) continue;
        pt.life -= dt;
        if (pt.life <= 0) {
          pt.active = false;
          pt.mesh.visible = false;
          continue;
        }
        pt.vy -= 14 * dt;
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.z += pt.vz * dt;
        pt.mesh.rotation.x += 6 * dt;
        pt.mesh.rotation.y += 6 * dt;
        pt.mesh.scale.setScalar(Math.max(0.1, pt.life * 1.7));
      }

      // Smooth Damped 3D Camera Tracking + Sun Light Tracking
      world.cameraX = THREE.MathUtils.damp(world.cameraX, p.x, 6.5, dt);
      const preset = cameraPresetRef.current;
      const camOffsetX = preset === 'angled' ? 2.4 : preset === 'close' ? 1.4 : 0.4;
      const camOffsetY = preset === 'angled' ? 4.3 : preset === 'close' ? 3.2 : 3.1;
      const camOffsetZ = preset === 'angled' ? 10.8 : preset === 'close' ? 8.2 : 12.2;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, world.cameraX + camOffsetX, 7, dt);
      camera.position.y = THREE.MathUtils.damp(
        camera.position.y,
        Math.max(2.6, p.y * 0.55 + camOffsetY),
        6,
        dt
      );
      camera.position.z = THREE.MathUtils.damp(camera.position.z, camOffsetZ, 6, dt);

      _lookTarget.set(world.cameraX + (preset === 'side' ? 0.4 : 1.0), p.y * 0.45 + 1.65, 0);
      camera.lookAt(_lookTarget);

      // Keep sun shadow frustum centered near player
      sunLight.position.set(world.cameraX + 10, 18, 12);
      sunLight.target.position.set(world.cameraX, 0, 0);
      sunLight.target.updateMatrixWorld();

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      disposeScenery();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
          else m.material.dispose();
        } else if ((obj as THREE.Sprite).isSprite) {
          const s = obj as THREE.Sprite;
          s.material.map?.dispose();
          s.material.dispose();
        }
      });
      groundTex.dispose();
      platTex.dispose();
      shadowTex.dispose();
      envTex.dispose();
      renderer.dispose();
      cameraRef.current = null;
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [finalizeExam, student.character, totalQuestions]);

  // Direct 3D Arena Mouse & Touch Controls
  const handleArenaPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activeQuestionIdx !== null || paused) return;
    if (e.pointerType === 'touch') setIsTouchMode(true);

    const world = worldRef.current;
    const camera = cameraRef.current;
    if (!world || !camera) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Project 3D player position into screen space
    _projVec.set(world.player.x, world.player.y + 0.9, 0).project(camera);
    const playerScreenX = (_projVec.x * 0.5 + 0.5) * rect.width;
    const playerScreenY = (-_projVec.y * 0.5 + 0.5) * rect.height;

    const now = Date.now();
    if (now - lastTapTimeRef.current < 280) {
      inputRef.current.jumpQueued = true;
    }
    lastTapTimeRef.current = now;

    if (clickY < playerScreenY - 28) {
      inputRef.current.jumpQueued = true;
    }

    if (clickX < playerScreenX - 24) {
      inputRef.current.pointerWalkDir = -1;
    } else if (clickX > playerScreenX + 24) {
      inputRef.current.pointerWalkDir = 1;
    }

    if (e.pointerType === 'touch') {
      touchStartYRef.current = e.clientY;
    }
  };

  const handleArenaPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' && touchStartYRef.current !== null) {
      if (touchStartYRef.current - e.clientY > 36) {
        inputRef.current.jumpQueued = true;
        touchStartYRef.current = e.clientY;
      }
    }
  };

  const handleArenaPointerUp = () => {
    inputRef.current.pointerWalkDir = 0;
    touchStartYRef.current = null;
  };

  const handleArenaWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY < -10) {
      inputRef.current.jumpQueued = true;
    }
  };

  const handleQuestionComplete = (record: AnsweredRecord) => {
    if (worldRef.current && activeQuestionIdx !== null) {
      const targetBox = worldRef.current.boxes.find((b) => b.questionIndex === activeQuestionIdx);
      if (targetBox) {
        targetBox.answered = true;
        if (targetBox.rig) {
          targetBox.rig.cubeMesh.material = targetBox.rig.answeredMaterial;
          (targetBox.rig.haloMesh.material as THREE.MeshBasicMaterial).opacity = 0;
          const oldMap = targetBox.rig.badgeSprite.material.map;
          targetBox.rig.badgeSprite.material.map = createNumberBadgeTexture(
            `#${targetBox.questionIndex + 1}`,
            true,
            maxAnisoRef.current
          );
          targetBox.rig.badgeSprite.material.needsUpdate = true;
          oldMap?.dispose();
        }
      }
    }

    const updated = [...answersRef.current, record];
    setAnswers(updated);
    setActiveQuestionIdx(null);

    if (updated.length >= totalQuestions) {
      onNotify(
        'success',
        'Semua Prasasti Terjawab!',
        'Menuju monumen finis hijau di ujung jalur 3D atau tekan tombol Selesaikan di HUD.'
      );
    }
  };

  const cycleCameraPreset = () => {
    setCameraPreset((prev) => (prev === 'angled' ? 'side' : prev === 'side' ? 'close' : 'angled'));
  };

  const answeredCount = answers.length;
  const correctSoFar = answers.filter((a) => a.isCorrect).length;
  const estimatedScore =
    totalQuestions > 0 ? Math.round((correctSoFar / totalQuestions) * 100) : 0;
  const isTimeCritical = secondsLeft <= 60;

  return (
    <div className="fixed inset-0 z-[70] bg-[#1B4332] overflow-hidden select-none">
      {/* Dedicated WebGL 3D Mount Container */}
      <div
        ref={mountRef}
        onPointerDown={handleArenaPointerDown}
        onPointerMove={handleArenaPointerMove}
        onPointerUp={handleArenaPointerUp}
        onPointerCancel={handleArenaPointerUp}
        onWheel={handleArenaWheel}
        className="w-full h-full touch-none cursor-crosshair"
      />

      {/* Top HUD Bar (no backdrop-blur & no animate-pulse over WebGL) */}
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
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-lg border transition-colors ${
                isTimeCritical
                  ? 'bg-red-700 text-white border-red-300'
                  : 'bg-[#1B4332]/95 text-[#FDF6E3] border-[#F59E0B]/60'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Tampilkan HUD</span>
              <span className="font-mono tabular-nums">{formatTimeMMSS(secondsLeft)}</span>
              <span className="tabular-nums">· {answeredCount}/{totalQuestions}</span>
            </button>
          </div>
        )}

        {(!hudHidden || hudHoverOpen) && (
          <header className="m-2 sm:m-3 px-3 sm:px-4 py-2.5 rounded-2xl bg-[#1B4332]/95 text-[#FDF6E3] border border-[#F59E0B]/40 shadow-xl pointer-events-auto">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              {/* Left: Student & Package */}
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="px-2.5 py-1 rounded-lg bg-[#F59E0B] text-[#1B4332] text-xs font-bold shrink-0">
                  {examPackage.code} · 3D
                </span>
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold truncate">
                    {student.name} <span className="font-normal opacity-80">({student.className})</span>
                  </p>
                  <p className="text-[11px] text-[#FDE68A] inline-flex items-center gap-1">
                    {isTouchMode ? (
                      <>
                        <Smartphone className="w-3 h-3" /> Mode Sentuh &amp; Panah Layar
                      </>
                    ) : (
                      <>
                        <Monitor className="w-3 h-3" /> Mode Mouse &amp; Keyboard · Waspada T-Rex &amp; Monster 3D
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
                      ? 'bg-red-700 text-white border-red-300'
                      : 'bg-white/10 text-[#FDF6E3] border-white/20'
                  }`}
                >
                  {formatTimeMMSS(secondsLeft)}
                </span>
              </div>

              {/* Right: Camera Preset, Audio, Pause, Auto-hide, Finish */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={cycleCameraPreset}
                  title="Ubah sudut kamera 3D"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold transition-colors"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{CAMERA_PRESET_LABELS[cameraPreset]}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBgmEnabled(toneAudio.toggleBgm())}
                  title={bgmEnabled ? 'Matikan musik latar' : 'Nyalakan musik latar'}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                    bgmEnabled && !muted
                      ? 'bg-[#F59E0B]/25 text-[#FDE68A] border border-[#F59E0B]/50'
                      : 'bg-white/10 text-[#FDF6E3]/65 hover:bg-white/20'
                  }`}
                >
                  <Music className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{bgmEnabled ? 'Musik On' : 'Musik Off'}</span>
                </button>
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
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/90 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/80 shadow-lg flex items-center justify-center touch-none select-none"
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
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#1B4332]/90 hover:bg-[#1B4332] active:scale-95 text-[#FDF6E3] border-2 border-[#F59E0B]/80 shadow-lg flex items-center justify-center touch-none select-none"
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
          className="pointer-events-auto px-6 h-14 sm:h-16 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] active:scale-95 text-[#1B4332] font-display font-bold text-sm sm:text-base border-2 border-[#1B4332] shadow-lg inline-flex items-center gap-1.5 touch-none select-none"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          LOMPAT
        </button>
      </div>

      {/* Pause Overlay (solid high-contrast, no backdrop-blur over WebGL) */}
      {paused && activeQuestionIdx === null && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#081C15]/80 p-4">
          <div className="bg-[#FDF6E3] rounded-2xl border border-[#1B4332]/20 p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl space-y-4">
            <h3 className="font-display text-2xl font-bold text-[#1B4332]">Ekspedisi 3D Dijeda</h3>
            <p className="text-sm text-[#1B4332]/80">
              Injak monster T-Rex, Raptor, Triceratops, dan Golem Batu untuk bonus poin, lalu sundul Kotak Prasasti (?) untuk menjawab soal HOTS.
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
                Kumpulkan &amp; Lihat Hasil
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
