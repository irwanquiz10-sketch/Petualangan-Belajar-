import { CharacterId } from '../types/nusaquest';
import { CHARACTER_META } from '../components/ExpeditionArtwork';

export type MonsterVariant = 'trex' | 'raptor' | 'triceratops' | 'golem';

export interface Platform2D {
  x: number;
  yTop: number;
  w: number;
  thickness: number;
}

export interface Particle2D {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}

export interface LevelTheme {
  levelNumber: number;
  name: string;
  difficultyLabel: 'Ringan' | 'Sedang' | 'Sulit' | 'Berat';
  skyStops: [string, string, string];
  celestialType: 'sun' | 'sunset' | 'bloodmoon' | 'moon';
  celestialCore: string;
  celestialHalo: string;
  cloudColor: string;
  farMountainColor: string;
  ruinColor: string;
  ruinStyle: 'candi' | 'stupa' | 'volcano' | 'fortress';
  midHillColor: string;
  treeTrunkColor: string;
  treeCrownColor: string;
  earthBaseColor: string;
  earthTileColor: string;
  turfColor: string;
  turfTopColor: string;
  platformBodyColor: string;
  platformStrokeColor: string;
  platformCapColor: string;
  speedMultiplier: number;
  platformBoost: number;
  extraGuards: number;
  segmentGap: number;
  badgeClass: string;
}

export const LEVEL_THEMES: LevelTheme[] = [
  {
    levelNumber: 1,
    name: 'Lembah Rimba Nusantara',
    difficultyLabel: 'Ringan',
    skyStops: ['#CFEFD8', '#E9F5DB', '#FDF6E3'],
    celestialType: 'sun',
    celestialCore: '#F59E0B',
    celestialHalo: 'rgba(253, 230, 138, 0.55)',
    cloudColor: 'rgba(255, 255, 255, 0.88)',
    farMountainColor: '#74C69D',
    ruinColor: '#52B788',
    ruinStyle: 'candi',
    midHillColor: '#40916C',
    treeTrunkColor: '#5C4033',
    treeCrownColor: '#2D6A4F',
    earthBaseColor: '#3B281E',
    earthTileColor: '#4D3629',
    turfColor: '#2D6A4F',
    turfTopColor: '#52B788',
    platformBodyColor: '#57534E',
    platformStrokeColor: '#1B4332',
    platformCapColor: '#40916C',
    speedMultiplier: 0.78,
    platformBoost: 0,
    extraGuards: 0,
    segmentGap: 7.4,
    badgeClass: 'bg-emerald-600 text-white border-emerald-300',
  },
  {
    levelNumber: 2,
    name: 'Ngarai Candi Senja',
    difficultyLabel: 'Sedang',
    skyStops: ['#FCD34D', '#FDBA74', '#FEF3C7'],
    celestialType: 'sunset',
    celestialCore: '#EA580C',
    celestialHalo: 'rgba(251, 146, 60, 0.45)',
    cloudColor: 'rgba(255, 247, 237, 0.82)',
    farMountainColor: '#D97706',
    ruinColor: '#B45309',
    ruinStyle: 'stupa',
    midHillColor: '#9A3412',
    treeTrunkColor: '#451A03',
    treeCrownColor: '#65A30D',
    earthBaseColor: '#451A03',
    earthTileColor: '#78350F',
    turfColor: '#B45309',
    turfTopColor: '#F59E0B',
    platformBodyColor: '#A8A29E',
    platformStrokeColor: '#78350F',
    platformCapColor: '#D97706',
    speedMultiplier: 1.02,
    platformBoost: 0.2,
    extraGuards: 1,
    segmentGap: 7.8,
    badgeClass: 'bg-amber-600 text-white border-amber-300',
  },
  {
    levelNumber: 3,
    name: 'Kawah Vulkanik Kuno',
    difficultyLabel: 'Sulit',
    skyStops: ['#1E1B4B', '#7C2D12', '#C2410C'],
    celestialType: 'bloodmoon',
    celestialCore: '#FDBA74',
    celestialHalo: 'rgba(249, 115, 22, 0.38)',
    cloudColor: 'rgba(254, 215, 170, 0.24)',
    farMountainColor: '#431407',
    ruinColor: '#7C2D12',
    ruinStyle: 'volcano',
    midHillColor: '#292524',
    treeTrunkColor: '#1C1917',
    treeCrownColor: '#9A3412',
    earthBaseColor: '#1C1917',
    earthTileColor: '#292524',
    turfColor: '#9A3412',
    turfTopColor: '#EA580C',
    platformBodyColor: '#44403C',
    platformStrokeColor: '#1C1917',
    platformCapColor: '#DC2626',
    speedMultiplier: 1.26,
    platformBoost: 0.35,
    extraGuards: 2,
    segmentGap: 8.1,
    badgeClass: 'bg-orange-700 text-white border-orange-300',
  },
  {
    levelNumber: 4,
    name: 'Benteng Badai Nusantara',
    difficultyLabel: 'Berat',
    skyStops: ['#090D16', '#1E1B4B', '#143326'],
    celestialType: 'moon',
    celestialCore: '#E2E8F0',
    celestialHalo: 'rgba(148, 163, 184, 0.30)',
    cloudColor: 'rgba(148, 163, 184, 0.22)',
    farMountainColor: '#1E293B',
    ruinColor: '#0F172A',
    ruinStyle: 'fortress',
    midHillColor: '#134E4A',
    treeTrunkColor: '#0F172A',
    treeCrownColor: '#065F46',
    earthBaseColor: '#0F172A',
    earthTileColor: '#1E293B',
    turfColor: '#0F766E',
    turfTopColor: '#2DD4BF',
    platformBodyColor: '#334155',
    platformStrokeColor: '#0F172A',
    platformCapColor: '#14B8A6',
    speedMultiplier: 1.48,
    platformBoost: 0.48,
    extraGuards: 3,
    segmentGap: 8.3,
    badgeClass: 'bg-slate-900 text-teal-200 border-teal-400',
  },
];

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export function drawLevelBackdrop2D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraX: number,
  groundY: number,
  elapsed: number,
  theme: LevelTheme = LEVEL_THEMES[0]
): void {
  // Sky Gradient
  const skyGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  skyGrad.addColorStop(0, theme.skyStops[0]);
  skyGrad.addColorStop(0.58, theme.skyStops[1]);
  skyGrad.addColorStop(1, theme.skyStops[2]);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Night / Storm Stars for Levels 3-4
  if (theme.levelNumber >= 3) {
    ctx.fillStyle = theme.levelNumber === 4 ? 'rgba(226, 232, 240, 0.72)' : 'rgba(253, 186, 116, 0.42)';
    const starCols = 18;
    for (let i = 0; i < starCols; i++) {
      const sx = ((i * 137 + 45) % Math.max(300, width));
      const sy = 26 + ((i * 73) % Math.max(120, groundY * 0.48));
      const twinkle = 1.2 + Math.sin(elapsed * 2.5 + i) * 0.7;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0.8, twinkle), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Sun / Sunset / Moon Celestial Body
  const sunX = Math.max(width * 0.76, width - 150);
  const sunY =
    theme.celestialType === 'sunset'
      ? Math.max(92, groundY * 0.36)
      : Math.max(72, height * 0.16);

  ctx.fillStyle = theme.celestialHalo;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 50, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = theme.celestialCore;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 31, 0, Math.PI * 2);
  ctx.fill();

  if (theme.celestialType === 'moon') {
    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.beginPath();
    ctx.arc(sunX - 9, sunY - 6, 7, 0, Math.PI * 2);
    ctx.arc(sunX + 10, sunY + 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Drifting Clouds / Ash Plumes (parallax 0.12x)
  ctx.fillStyle = theme.cloudColor;
  const cloudSpacing = 280;
  const cloudScroll = (cameraX * 8 + elapsed * (theme.levelNumber >= 3 ? 16 : 10)) % cloudSpacing;
  for (let cx = -cloudSpacing; cx < width + cloudSpacing; cx += cloudSpacing) {
    const drawX = cx - cloudScroll;
    const cy = 66 + (Math.abs(Math.round(cx / cloudSpacing)) % 2) * 32;
    ctx.beginPath();
    ctx.ellipse(drawX, cy, 42, 16, 0, 0, Math.PI * 2);
    ctx.ellipse(drawX + 26, cy - 8, 28, 15, 0, 0, Math.PI * 2);
    ctx.ellipse(drawX - 24, cy - 3, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far Mountains (parallax 0.22x)
  const farSpacing = 340;
  const farOffset = ((cameraX * 13) % farSpacing + farSpacing) % farSpacing;
  ctx.fillStyle = theme.farMountainColor;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = -farSpacing; x <= width + farSpacing; x += farSpacing) {
    const mx = x - farOffset;
    ctx.lineTo(mx + 60, groundY - 95);
    ctx.lineTo(mx + 145, groundY - 148);
    ctx.lineTo(mx + 225, groundY - 82);
    ctx.lineTo(mx + 300, groundY - 122);
  }
  ctx.lineTo(width + farSpacing, groundY);
  ctx.closePath();
  ctx.fill();

  // Biome-Specific Landmarks
  for (let x = -farSpacing; x < width + farSpacing; x += farSpacing) {
    const tx = x - farOffset + 172;
    ctx.fillStyle = theme.ruinColor;
    if (theme.ruinStyle === 'candi') {
      ctx.fillRect(tx - 18, groundY - 76, 36, 76);
      ctx.fillRect(tx - 12, groundY - 94, 24, 20);
      ctx.beginPath();
      ctx.moveTo(tx - 10, groundY - 94);
      ctx.lineTo(tx, groundY - 114);
      ctx.lineTo(tx + 10, groundY - 94);
      ctx.closePath();
      ctx.fill();
    } else if (theme.ruinStyle === 'stupa') {
      ctx.fillRect(tx - 26, groundY - 46, 52, 46);
      ctx.fillRect(tx - 18, groundY - 68, 36, 22);
      ctx.beginPath();
      ctx.arc(tx, groundY - 68, 16, Math.PI, 0);
      ctx.fill();
      ctx.fillRect(tx - 3, groundY - 98, 6, 18);
    } else if (theme.ruinStyle === 'volcano') {
      // Smoking volcano cone + orange crater rim
      ctx.beginPath();
      ctx.moveTo(tx - 46, groundY);
      ctx.lineTo(tx - 14, groundY - 118);
      ctx.lineTo(tx + 14, groundY - 118);
      ctx.lineTo(tx + 46, groundY);
      ctx.closePath();
      ctx.fill();
      const glow = 0.55 + Math.sin(elapsed * 4 + x) * 0.2;
      ctx.fillStyle = `rgba(249, 115, 22, ${glow.toFixed(2)})`;
      ctx.fillRect(tx - 12, groundY - 121, 24, 6);
    } else {
      // Fortress Citadel Battlements
      ctx.fillRect(tx - 30, groundY - 94, 60, 94);
      ctx.fillRect(tx - 32, groundY - 110, 14, 16);
      ctx.fillRect(tx - 7, groundY - 110, 14, 16);
      ctx.fillRect(tx + 18, groundY - 110, 14, 16);
      // Glowing banner slit
      ctx.fillStyle = '#2DD4BF';
      ctx.fillRect(tx - 3, groundY - 76, 6, 16);
    }
  }

  // Midground Hills & Flora (parallax 0.45x)
  const midSpacing = 220;
  const midOffset = ((cameraX * 26) % midSpacing + midSpacing) % midSpacing;
  ctx.fillStyle = theme.midHillColor;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  for (let x = -midSpacing; x <= width + midSpacing; x += midSpacing) {
    const hx = x - midOffset;
    ctx.quadraticCurveTo(hx + midSpacing * 0.5, groundY - 84, hx + midSpacing, groundY - 18);
  }
  ctx.lineTo(width + midSpacing, groundY);
  ctx.closePath();
  ctx.fill();

  // Midground Trees / Scorched Pines / Monoliths
  for (let x = -midSpacing; x < width + midSpacing; x += midSpacing) {
    const treeX = x - midOffset + 76;
    ctx.fillStyle = theme.treeTrunkColor;
    ctx.fillRect(treeX - 6, groundY - 84, 12, 84);
    ctx.fillStyle = theme.treeCrownColor;
    if (theme.levelNumber >= 3) {
      // Sharp jagged ancient silhouettes
      ctx.beginPath();
      ctx.moveTo(treeX - 28, groundY - 64);
      ctx.lineTo(treeX, groundY - 118);
      ctx.lineTo(treeX + 28, groundY - 64);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(treeX, groundY - 96, 32, 0, Math.PI * 2);
      ctx.arc(treeX - 20, groundY - 82, 22, 0, Math.PI * 2);
      ctx.arc(treeX + 22, groundY - 84, 24, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export function drawJungleBackdrop2D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraX: number,
  groundY: number,
  elapsed: number
): void {
  drawLevelBackdrop2D(ctx, width, height, cameraX, groundY, elapsed, LEVEL_THEMES[0]);
}

export function drawGroundAndPlatforms2D(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  cameraX: number,
  groundY: number,
  scale: number,
  platforms: Platform2D[],
  worldToScreenX: (wx: number) => number,
  theme: LevelTheme = LEVEL_THEMES[0]
): void {
  // Earth base
  ctx.fillStyle = theme.earthBaseColor;
  ctx.fillRect(0, groundY, width, height - groundY);

  // Stone block stripes along ground
  const tileW = Math.max(36, scale * 0.9);
  const tileOffset = ((cameraX * scale) % tileW + tileW) % tileW;
  ctx.fillStyle = theme.earthTileColor;
  for (let x = -tileW; x < width + tileW; x += tileW) {
    roundRectPath(ctx, x - tileOffset + 3, groundY + 14, tileW - 6, 22, 5);
    ctx.fill();
  }

  // Top Turf / Crust Strip
  ctx.fillStyle = theme.turfColor;
  ctx.fillRect(0, groundY - 4, width, 16);
  ctx.fillStyle = theme.turfTopColor;
  ctx.fillRect(0, groundY - 4, width, 6);

  // Floating Stone Platforms
  for (const plat of platforms) {
    const sx = worldToScreenX(plat.x);
    const sw = plat.w * scale;
    if (sx + sw < -40 || sx > width + 40) continue;

    const sy = groundY - plat.yTop * scale;
    const sh = Math.max(16, plat.thickness * scale);

    // Drop shadow
    ctx.fillStyle = 'rgba(8, 28, 21, 0.22)';
    roundRectPath(ctx, sx + 3, sy + 5, sw, sh, 8);
    ctx.fill();

    // Stone body
    ctx.fillStyle = theme.platformBodyColor;
    ctx.strokeStyle = theme.platformStrokeColor;
    ctx.lineWidth = 2;
    roundRectPath(ctx, sx, sy, sw, sh, 8);
    ctx.fill();
    ctx.stroke();

    // Colored top cap
    ctx.fillStyle = theme.platformCapColor;
    roundRectPath(ctx, sx + 2, sy + 1, sw - 4, Math.min(9, sh * 0.42), 5);
    ctx.fill();

    // Stone brick ticks
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(sx + sw * 0.35, sy + 8);
    ctx.lineTo(sx + sw * 0.35, sy + sh - 3);
    ctx.moveTo(sx + sw * 0.7, sy + 8);
    ctx.lineTo(sx + sw * 0.7, sy + sh - 3);
    ctx.stroke();
  }
}

export function drawPrasastiBox2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  sizePx: number,
  answered: boolean,
  numberLabel: string,
  elapsed: number,
  isCorrect?: boolean
): void {
  const half = sizePx / 2;
  const x = cx - half;
  const y = cy - half;

  if (!answered) {
    const pulse = 0.22 + Math.sin(elapsed * 4.2) * 0.08;
    ctx.fillStyle = `rgba(245, 158, 11, ${pulse.toFixed(2)})`;
    roundRectPath(ctx, x - 7, y - 7, sizePx + 14, sizePx + 14, 14);
    ctx.fill();
  }

  // Block body
  const grad = ctx.createLinearGradient(x, y, x + sizePx, y + sizePx);
  if (answered) {
    if (isCorrect === false) {
      grad.addColorStop(0, '#FCA5A5');
      grad.addColorStop(1, '#EF4444');
    } else {
      grad.addColorStop(0, '#6EE7B7');
      grad.addColorStop(1, '#10B981');
    }
  } else {
    grad.addColorStop(0, '#FDE68A');
    grad.addColorStop(0.45, '#F59E0B');
    grad.addColorStop(1, '#D97706');
  }

  ctx.fillStyle = grad;
  ctx.strokeStyle = answered ? (isCorrect === false ? '#7F1D1D' : '#065F46') : '#78350F';
  ctx.lineWidth = 2.5;
  roundRectPath(ctx, x, y, sizePx, sizePx, 9);
  ctx.fill();
  ctx.stroke();

  // Inner carved border
  ctx.strokeStyle = answered ? 'rgba(255, 255, 255, 0.7)' : 'rgba(254, 243, 199, 0.85)';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, x + 5, y + 5, sizePx - 10, sizePx - 10, 5);
  ctx.stroke();

  // '?', '✓', or '✗' glyph (non-hue-only state)
  ctx.fillStyle = answered ? (isCorrect === false ? '#450A0A' : '#064E3B') : '#1B4332';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 ${Math.round(sizePx * 0.56)}px Fredoka, sans-serif`;
  ctx.fillText(answered ? (isCorrect === false ? '✗' : '✓') : '?', cx, cy + 1);

  // Number tag directly above box
  const tagW = Math.max(30, sizePx * 0.68);
  const tagH = 18;
  ctx.fillStyle = answered ? (isCorrect === false ? '#991B1B' : '#065F46') : '#1B4332';
  roundRectPath(ctx, cx - tagW / 2, y - 22, tagW, tagH, 5);
  ctx.fill();
  ctx.fillStyle = '#FDF6E3';
  ctx.font = '700 11px monospace';
  ctx.fillText(numberLabel, cx, y - 13);
}

export function drawGem2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radiusPx: number,
  elapsed: number
): void {
  const bob = Math.sin(elapsed * 3.4 + cx * 0.05) * 4;
  const y = cy + bob;
  const wScale = 0.72 + Math.abs(Math.sin(elapsed * 2.5)) * 0.28;
  const rx = radiusPx * wScale;
  const ry = radiusPx * 1.15;

  ctx.save();
  ctx.translate(cx, y);

  ctx.beginPath();
  ctx.moveTo(0, -ry);
  ctx.lineTo(rx, 0);
  ctx.lineTo(0, ry);
  ctx.lineTo(-rx, 0);
  ctx.closePath();
  ctx.fillStyle = '#38BDF8';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#0369A1';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -ry * 0.6);
  ctx.lineTo(rx * 0.55, 0);
  ctx.lineTo(0, ry * 0.6);
  ctx.lineTo(-rx * 0.55, 0);
  ctx.closePath();
  ctx.fillStyle = '#BAE6FD';
  ctx.fill();

  ctx.restore();
}

export function drawFinishMonument2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  groundY: number,
  scale: number,
  allDone: boolean,
  elapsed: number
): void {
  const h = scale * 4.1;
  const wave = Math.sin(elapsed * 5.2) * 5;

  ctx.fillStyle = '#44403C';
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2;
  roundRectPath(ctx, cx - scale * 0.65, groundY - scale * 0.45, scale * 1.3, scale * 0.45, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FDF6E3';
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2;
  roundRectPath(ctx, cx - 4, groundY - h, 8, h - scale * 0.4, 4);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = allDone ? '#10B981' : '#F59E0B';
  ctx.strokeStyle = allDone ? '#065F46' : '#78350F';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx + 4, groundY - h + 8);
  ctx.quadraticCurveTo(cx + scale * 0.7, groundY - h + 8 + wave, cx + scale * 1.25, groundY - h + 26 + wave * 0.6);
  ctx.lineTo(cx + 4, groundY - h + 44);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = allDone ? '#34D399' : '#FBBF24';
  ctx.beginPath();
  ctx.arc(cx, groundY - h - 4, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#1B4332';
  ctx.font = '700 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(allDone ? 'FINIS SIAP' : 'FINIS', cx, groundY - h - 20);
}

export function drawLevelGate2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  groundY: number,
  scale: number,
  unlocked: boolean,
  currentCorrect: number,
  requiredCorrect: number,
  isFinalLevel: boolean,
  elapsed: number
): void {
  const archW = scale * 2.1;
  const archH = scale * 3.4;
  const left = cx - archW / 2;
  const top = groundY - archH;

  // Stone Arch Pillars
  ctx.fillStyle = '#44403C';
  ctx.strokeStyle = '#1C1917';
  ctx.lineWidth = 2;
  roundRectPath(ctx, left, top + scale * 0.4, scale * 0.45, archH - scale * 0.4, 6);
  ctx.fill();
  ctx.stroke();
  roundRectPath(ctx, cx + archW / 2 - scale * 0.45, top + scale * 0.4, scale * 0.45, archH - scale * 0.4, 6);
  ctx.fill();
  ctx.stroke();

  // Top Lintel
  ctx.fillStyle = unlocked ? '#065F46' : '#57534E';
  roundRectPath(ctx, left - 6, top, archW + 12, scale * 0.56, 8);
  ctx.fill();
  ctx.stroke();

  // Portal Interior
  const innerX = left + scale * 0.45;
  const innerW = archW - scale * 0.9;
  const innerTop = top + scale * 0.56;
  const innerH = archH - scale * 0.56;

  if (unlocked) {
    const pulse = 0.72 + Math.sin(elapsed * 5) * 0.18;
    const portalGrad = ctx.createLinearGradient(innerX, innerTop, innerX, groundY);
    portalGrad.addColorStop(0, `rgba(52, 211, 153, ${pulse.toFixed(2)})`);
    portalGrad.addColorStop(0.5, 'rgba(16, 185, 129, 0.92)');
    portalGrad.addColorStop(1, 'rgba(245, 158, 11, 0.85)');
    ctx.fillStyle = portalGrad;
    ctx.fillRect(innerX, innerTop, innerW, innerH);

    // Swirling Ring
    ctx.strokeStyle = '#FEF3C7';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(
      cx,
      innerTop + innerH * 0.5,
      innerW * 0.34,
      innerH * 0.3 + Math.sin(elapsed * 4) * 3,
      0,
      0,
      Math.PI * 2
    );
    ctx.stroke();
  } else {
    // Locked Iron Gate Bars
    ctx.fillStyle = 'rgba(28, 25, 23, 0.72)';
    ctx.fillRect(innerX, innerTop, innerW, innerH);
    ctx.strokeStyle = '#9CA3AF';
    ctx.lineWidth = 3;
    for (let i = 1; i <= 3; i++) {
      const bx = innerX + (innerW * i) / 4;
      ctx.beginPath();
      ctx.moveTo(bx, innerTop);
      ctx.lineTo(bx, groundY);
      ctx.stroke();
    }
    // Lock Emblem
    const lockY = innerTop + innerH * 0.46;
    ctx.fillStyle = '#F59E0B';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 2;
    roundRectPath(ctx, cx - 12, lockY - 6, 24, 18, 4);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, lockY - 6, 7, Math.PI, 0);
    ctx.stroke();
  }

  // Gate Status Pill Above Lintel
  const pillW = Math.max(132, scale * 2.75);
  const pillH = 24;
  ctx.fillStyle = unlocked ? '#065F46' : '#991B1B';
  ctx.strokeStyle = unlocked ? '#6EE7B7' : '#FCA5A5';
  ctx.lineWidth = 1.5;
  roundRectPath(ctx, cx - pillW / 2, top - 32, pillW, pillH, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = unlocked
    ? isFinalLevel
      ? '✓ FINIS TERBUKA'
      : '✓ NAIK LEVEL!'
    : `🔒 TERKUNCI (${currentCorrect}/${requiredCorrect})`;
  ctx.fillText(label, cx, top - 20);
}

export function drawExplorer2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottomY: number,
  scale: number,
  character: CharacterId,
  facing: 1 | -1,
  vx: number,
  onGround: boolean,
  invulnTimer: number,
  elapsed: number
): void {
  if (invulnTimer > 0 && Math.floor(invulnTimer * 12) % 2 === 0) return;

  const meta = CHARACTER_META[character];
  const isMoving = Math.abs(vx) > 0.35;
  const runPhase = elapsed * 14;
  const legSwing = !onGround ? 9 : isMoving ? Math.sin(runPhase) * 11 : 0;
  const armSwing = !onGround ? -12 : isMoving ? -Math.sin(runPhase) * 10 : Math.sin(elapsed * 2.5) * 2;
  const bodyBob = !onGround ? 0 : isMoving ? Math.abs(Math.sin(runPhase)) * -3 : Math.sin(elapsed * 2.8) * 1.2;

  const unit = scale * 0.92;
  ctx.save();
  ctx.translate(cx, bottomY);

  if (onGround) {
    ctx.fillStyle = 'rgba(8, 28, 21, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 2, unit * 0.42, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.scale(facing, 1);
  ctx.translate(0, bodyBob);

  // Backpack
  ctx.fillStyle = '#92400E';
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2;
  roundRectPath(ctx, -unit * 0.38, -unit * 1.05, unit * 0.24, unit * 0.48, 5);
  ctx.fill();
  ctx.stroke();

  // Back Leg
  ctx.strokeStyle = '#143326';
  ctx.lineWidth = Math.max(6, unit * 0.15);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-unit * 0.08, -unit * 0.45);
  ctx.lineTo(-unit * 0.1 - legSwing * 0.7, -unit * 0.08);
  ctx.stroke();

  // Front Leg
  ctx.strokeStyle = '#1B4332';
  ctx.beginPath();
  ctx.moveTo(unit * 0.08, -unit * 0.45);
  ctx.lineTo(unit * 0.1 + legSwing * 0.7, -unit * 0.08);
  ctx.stroke();

  // Boots
  ctx.fillStyle = '#78350F';
  ctx.beginPath();
  ctx.ellipse(-unit * 0.08 - legSwing * 0.7, -unit * 0.04, unit * 0.13, unit * 0.07, 0, 0, Math.PI * 2);
  ctx.ellipse(unit * 0.12 + legSwing * 0.7, -unit * 0.04, unit * 0.13, unit * 0.07, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso Tunic
  ctx.fillStyle = meta.primary;
  ctx.strokeStyle = '#081C15';
  ctx.lineWidth = 2;
  roundRectPath(ctx, -unit * 0.23, -unit * 1.12, unit * 0.46, unit * 0.68, 9);
  ctx.fill();
  ctx.stroke();

  // Sash / Belt
  ctx.fillStyle = meta.secondary;
  ctx.fillRect(-unit * 0.22, -unit * 0.78, unit * 0.44, unit * 0.12);

  // Front Arm
  ctx.strokeStyle = '#FCD5B5';
  ctx.lineWidth = Math.max(5, unit * 0.14);
  ctx.beginPath();
  ctx.moveTo(unit * 0.06, -unit * 0.98);
  ctx.lineTo(unit * 0.18 + armSwing * 0.7, -unit * 0.64 - (onGround ? 0 : 8));
  ctx.stroke();

  // Head
  ctx.fillStyle = '#FCD5B5';
  ctx.strokeStyle = '#1B4332';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -unit * 1.38, unit * 0.27, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Eye & Smile
  ctx.fillStyle = '#1B4332';
  ctx.beginPath();
  ctx.arc(unit * 0.1, -unit * 1.4, unit * 0.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(unit * 0.08, -unit * 1.29, unit * 0.09, 0.1, Math.PI * 0.75);
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Character Headgear
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#1B4332';
  if (character === 'penjelajah') {
    ctx.fillStyle = meta.hatColor;
    ctx.beginPath();
    ctx.ellipse(0, -unit * 1.58, unit * 0.38, unit * 0.08, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = meta.secondary;
    ctx.beginPath();
    ctx.arc(0, -unit * 1.58, unit * 0.23, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (character === 'ksatria') {
    ctx.fillStyle = meta.hatColor;
    ctx.beginPath();
    ctx.arc(0, -unit * 1.48, unit * 0.27, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(0, -unit * 1.88);
    ctx.lineTo(unit * 0.08, -unit * 1.68);
    ctx.lineTo(-unit * 0.08, -unit * 1.68);
    ctx.closePath();
    ctx.fill();
  } else if (character === 'navigator') {
    ctx.fillStyle = meta.hatColor;
    ctx.beginPath();
    ctx.moveTo(-unit * 0.3, -unit * 1.54);
    ctx.lineTo(0, -unit * 1.84);
    ctx.lineTo(unit * 0.3, -unit * 1.54);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FDE68A';
    ctx.beginPath();
    ctx.arc(unit * 0.05, -unit * 1.65, unit * 0.05, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = meta.hatColor;
    roundRectPath(ctx, -unit * 0.28, -unit * 1.64, unit * 0.56, unit * 0.11, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = meta.secondary;
    ctx.beginPath();
    ctx.moveTo(-unit * 0.2, -unit * 1.64);
    ctx.lineTo(-unit * 0.12, -unit * 1.8);
    ctx.lineTo(unit * 0.12, -unit * 1.8);
    ctx.lineTo(unit * 0.2, -unit * 1.64);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

export function drawMonster2D(
  ctx: CanvasRenderingContext2D,
  cx: number,
  bottomY: number,
  scale: number,
  variant: MonsterVariant,
  facing: 1 | -1,
  alive: boolean,
  squashTimer: number,
  elapsed: number,
  idx: number,
  levelNumber: number = 1
): void {
  if (!alive && squashTimer <= 0) return;

  const speedFactor = 1 + (levelNumber - 1) * 0.18;
  const phase = elapsed * (variant === 'raptor' ? 11 : 7) * speedFactor + idx * 1.3;
  const walkBob = alive ? Math.abs(Math.sin(phase)) * -3 : 0;
  const legSwing = alive ? Math.sin(phase) * 7 : 0;
  const jawOpen = alive ? Math.max(0, Math.sin(elapsed * 4 + idx)) * 6 : 0;
  const unit = scale * 0.95;

  ctx.save();
  ctx.translate(cx, bottomY);

  // Harder levels give monsters a subtle danger ground ring
  if (alive && levelNumber >= 3) {
    ctx.fillStyle = levelNumber === 4 ? 'rgba(220, 38, 38, 0.24)' : 'rgba(249, 115, 22, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 2, unit * 0.65, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = 'rgba(8, 28, 21, 0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 2, unit * 0.55, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!alive) {
    ctx.scale(facing * 1.25, 0.25 + squashTimer * 0.6);
  } else {
    ctx.scale(facing, 1);
    ctx.translate(0, walkBob);
  }

  ctx.lineWidth = 2;
  if (variant === 'trex') {
    ctx.fillStyle = levelNumber >= 3 ? '#B91C1C' : '#15803D';
    ctx.strokeStyle = '#052E16';
    ctx.beginPath();
    ctx.moveTo(-unit * 0.2, -unit * 0.62);
    ctx.quadraticCurveTo(-unit * 0.72, -unit * 0.7, -unit * 0.95, -unit * 0.52 + Math.sin(phase) * 4);
    ctx.lineTo(-unit * 0.2, -unit * 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F59E0B';
    for (let s = 0; s < 3; s++) {
      ctx.beginPath();
      ctx.moveTo(-unit * 0.24 + s * unit * 0.14, -unit * 0.96);
      ctx.lineTo(-unit * 0.17 + s * unit * 0.14, -unit * 1.12);
      ctx.lineTo(-unit * 0.1 + s * unit * 0.14, -unit * 0.95);
      ctx.closePath();
      ctx.fill();
    }

    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = Math.max(6, unit * 0.16);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-unit * 0.1, -unit * 0.42);
    ctx.lineTo(-unit * 0.1 - legSwing * 0.6, -unit * 0.05);
    ctx.moveTo(unit * 0.15, -unit * 0.42);
    ctx.lineTo(unit * 0.15 + legSwing * 0.6, -unit * 0.05);
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#DC2626' : '#16A34A';
    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -unit * 0.68, unit * 0.36, unit * 0.34, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#FECACA' : '#BBF7D0';
    ctx.beginPath();
    ctx.ellipse(unit * 0.12, -unit * 0.64, unit * 0.18, unit * 0.24, -0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(unit * 0.24, -unit * 0.72);
    ctx.lineTo(unit * 0.42, -unit * 0.64);
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#DC2626' : '#16A34A';
    ctx.strokeStyle = '#052E16';
    ctx.lineWidth = 2;
    roundRectPath(ctx, unit * 0.04, -unit * 1.44, unit * 0.62, unit * 0.34, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#991B1B' : '#15803D';
    roundRectPath(ctx, unit * 0.1, -unit * 1.12 + jawOpen * 0.5, unit * 0.5, unit * 0.14, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    for (let t = 0; t < 4; t++) {
      const tx = unit * 0.2 + t * unit * 0.1;
      ctx.beginPath();
      ctx.moveTo(tx, -unit * 1.11);
      ctx.lineTo(tx + 3, -unit * 1.03);
      ctx.lineTo(tx + 6, -unit * 1.11);
      ctx.closePath();
      ctx.fill();
    }

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(unit * 0.24, -unit * 1.32, unit * 0.07, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#052E16';
    ctx.beginPath();
    ctx.arc(unit * 0.26, -unit * 1.32, unit * 0.03, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'raptor') {
    ctx.fillStyle = levelNumber >= 4 ? '#7C3AED' : '#DC2626';
    ctx.strokeStyle = '#450A0A';
    ctx.beginPath();
    ctx.moveTo(-unit * 0.16, -unit * 0.56);
    ctx.lineTo(-unit * 0.88, -unit * 0.66 + Math.sin(phase) * 4);
    ctx.lineTo(-unit * 0.16, -unit * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = Math.max(5, unit * 0.12);
    ctx.beginPath();
    ctx.moveTo(-unit * 0.05, -unit * 0.4);
    ctx.lineTo(-unit * 0.05 - legSwing * 0.8, -unit * 0.04);
    ctx.moveTo(unit * 0.1, -unit * 0.4);
    ctx.lineTo(unit * 0.1 + legSwing * 0.8, -unit * 0.04);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(unit * 0.04, -unit * 0.6, unit * 0.34, unit * 0.22, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    roundRectPath(ctx, unit * 0.16, -unit * 1.12, unit * 0.46, unit * 0.24, 7);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.moveTo(unit * 0.18, -unit * 1.12);
    ctx.lineTo(unit * 0.08, -unit * 1.28);
    ctx.lineTo(unit * 0.34, -unit * 1.12);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(unit * 0.36, -unit * 1.02, unit * 0.055, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#450A0A';
    ctx.beginPath();
    ctx.arc(unit * 0.38, -unit * 1.02, unit * 0.025, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'triceratops') {
    ctx.fillStyle = levelNumber >= 3 ? '#0369A1' : '#0D9488';
    ctx.strokeStyle = '#134E4A';
    ctx.lineWidth = Math.max(5, unit * 0.13);
    ctx.beginPath();
    ctx.moveTo(-unit * 0.28, -unit * 0.35);
    ctx.lineTo(-unit * 0.28 - legSwing * 0.4, -unit * 0.04);
    ctx.moveTo(unit * 0.18, -unit * 0.35);
    ctx.lineTo(unit * 0.18 + legSwing * 0.4, -unit * 0.04);
    ctx.stroke();

    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-unit * 0.06, -unit * 0.56, unit * 0.44, unit * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#0284C7' : '#14B8A6';
    ctx.beginPath();
    ctx.ellipse(unit * 0.24, -unit * 0.78, unit * 0.16, unit * 0.32, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#0369A1' : '#0D9488';
    roundRectPath(ctx, unit * 0.24, -unit * 0.8, unit * 0.34, unit * 0.26, 7);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FEF3C7';
    ctx.beginPath();
    ctx.moveTo(unit * 0.34, -unit * 0.8);
    ctx.lineTo(unit * 0.62, -unit * 1.05);
    ctx.lineTo(unit * 0.42, -unit * 0.72);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#134E4A';
    ctx.beginPath();
    ctx.arc(unit * 0.42, -unit * 0.68, unit * 0.045, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = levelNumber >= 4 ? '#334155' : '#57534E';
    ctx.strokeStyle = '#1C1917';
    ctx.lineWidth = Math.max(7, unit * 0.18);
    ctx.beginPath();
    ctx.moveTo(-unit * 0.16, -unit * 0.36);
    ctx.lineTo(-unit * 0.16 - legSwing * 0.4, -unit * 0.05);
    ctx.moveTo(unit * 0.16, -unit * 0.36);
    ctx.lineTo(unit * 0.16 + legSwing * 0.4, -unit * 0.05);
    ctx.stroke();

    ctx.lineWidth = 2.5;
    roundRectPath(ctx, -unit * 0.38, -unit * 1.08, unit * 0.76, unit * 0.74, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = levelNumber >= 3 ? '#EA580C' : '#40916C';
    roundRectPath(ctx, -unit * 0.34, -unit * 1.06, unit * 0.42, unit * 0.16, 6);
    ctx.fill();

    ctx.fillStyle = levelNumber >= 3 ? '#EF4444' : '#F59E0B';
    ctx.fillRect(-unit * 0.16, -unit * 0.88, unit * 0.12, unit * 0.09);
    ctx.fillRect(unit * 0.08, -unit * 0.88, unit * 0.12, unit * 0.09);
  }

  ctx.restore();
}
