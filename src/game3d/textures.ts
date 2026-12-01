import * as THREE from 'three';

let cachedSoftwareGl: boolean | null = null;

export function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  if (typeof document === 'undefined') {
    cachedSoftwareGl = false;
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return cachedSoftwareGl;
  } catch {
    cachedSoftwareGl = false;
    return false;
  }
}

export function createGrassPathTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Rich jungle moss & soil base
  ctx.fillStyle = '#2D6A4F';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic turf patches
  for (let i = 0; i < 420; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    const r = 8 + (i % 18);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(64, 145, 108, 0.35)' : i % 3 === 1 ? 'rgba(27, 67, 50, 0.3)' : 'rgba(116, 198, 157, 0.2)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Carved stone paving trail down center band
  ctx.fillStyle = '#6B705C';
  ctx.fillRect(0, 176, 512, 160);
  ctx.fillStyle = '#A5A58D';
  for (let sx = 0; sx < 512; sx += 64) {
    for (let sy = 182; sy < 330; sy += 48) {
      const offset = ((sy / 48) | 0) % 2 === 0 ? 0 : 28;
      ctx.fillStyle = ((sx + sy) % 128 === 0) ? '#9A9B82' : '#7F846D';
      ctx.fillRect((sx + offset) % 512, sy, 56, 40);
      ctx.strokeStyle = 'rgba(27, 67, 50, 0.45)';
      ctx.lineWidth = 3;
      ctx.strokeRect((sx + offset) % 512, sy, 56, 40);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createStonePlatformTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3B5249';
  ctx.fillRect(0, 0, 256, 256);

  // Carved stone bricks
  for (let y = 0; y < 256; y += 64) {
    const shift = (y / 64) % 2 === 0 ? 0 : 32;
    for (let x = -32; x < 256; x += 64) {
      ctx.fillStyle = ((x + y) % 128 === 0) ? '#4B6B5D' : '#354F44';
      ctx.fillRect(x + shift + 3, y + 3, 58, 58);
    }
  }

  // Moss top accent
  ctx.fillStyle = '#74C69D';
  ctx.fillRect(0, 0, 256, 18);
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(0, 20, 256, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createPrasastiFaceTexture(answered: boolean, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  // Base metallic gold or weathered stone
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  if (answered) {
    grad.addColorStop(0, '#9CA3AF');
    grad.addColorStop(1, '#6B7280');
  } else {
    grad.addColorStop(0, '#FBBF24');
    grad.addColorStop(1, '#D97706');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  // Outer carved border & rivets
  ctx.strokeStyle = answered ? '#4B5563' : '#78350F';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 238, 238);

  ctx.strokeStyle = answered ? '#D1D5DB' : '#FEF3C7';
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 10]);
  ctx.strokeRect(28, 28, 200, 200);
  ctx.setLineDash([]);

  // Corner studs
  ctx.fillStyle = answered ? '#4B5563' : '#78350F';
  for (const [cx, cy] of [
    [26, 26],
    [230, 26],
    [26, 230],
    [230, 230],
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Center symbol (? or ✓)
  ctx.fillStyle = answered ? '#F3F4F6' : '#1B4332';
  ctx.font = 'bold 148px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(answered ? '✓' : '?', 128, 136);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createNumberBadgeTexture(label: string, answered: boolean, maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 128, 64);
  ctx.fillStyle = answered ? '#4B5563' : '#1B4332';
  ctx.beginPath();
  ctx.roundRect(12, 8, 104, 48, 18);
  ctx.fill();

  ctx.strokeStyle = answered ? '#9CA3AF' : '#F59E0B';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = answered ? '#E5E7EB' : '#FDE68A';
  ctx.font = 'bold 30px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, 64, 34);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createDinoScaleTexture(
  baseHex: string,
  stripeHex: string,
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Tiger/dino dorsal striping
  ctx.fillStyle = stripeHex;
  for (let x = 0; x < 256; x += 38) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 18, 0);
    ctx.lineTo(x + 8, 165);
    ctx.lineTo(x - 4, 150);
    ctx.closePath();
    ctx.fill();
  }

  // Reptile scale cells
  ctx.strokeStyle = 'rgba(0,0,0,0.22)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 20) {
    const offset = ((y / 20) | 0) % 2 === 0 ? 0 : 10;
    for (let x = 0; x < 256; x += 20) {
      ctx.beginPath();
      ctx.arc(x + offset, y, 8, 0, Math.PI);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(8, 28, 21, 0.55)');
  grad.addColorStop(0.55, 'rgba(8, 28, 21, 0.24)');
  grad.addColorStop(1, 'rgba(8, 28, 21, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
