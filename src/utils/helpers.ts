import { AnsweredRecord, ExamSettings } from '../types/nusaquest';

export function isAttemptedAnswer(ans: AnsweredRecord): boolean {
  if (ans.type === 'BS' && Array.isArray(ans.bsStatements) && ans.bsStatements.length > 0) {
    return Array.isArray(ans.selectedBsValues) && ans.selectedBsValues.some((v) => v !== null);
  }
  return Array.isArray(ans.selectedIndices) && ans.selectedIndices.length > 0;
}

export function escapeHtml(input: unknown): string {
  const str = String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('/assets/') && !trimmed.includes('..')) {
    return trimmed;
  }
  if (trimmed.startsWith('data:image/') || trimmed.startsWith('data:application/pdf')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function toEmbeddableDriveUrl(rawUrl: string): string | null {
  const safe = sanitizeUrl(rawUrl);
  if (!safe) return null;
  // Convert standard Google Drive view links to /preview for iframe embedding
  const match = safe.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (match && match[1]) {
    return `https://drive.google.com/file/d/${encodeURIComponent(match[1])}/preview`;
  }
  const openMatch = safe.match(/drive\.google\.com\/open\?id=([^&]+)/);
  if (openMatch && openMatch[1]) {
    return `https://drive.google.com/file/d/${encodeURIComponent(openMatch[1])}/preview`;
  }
  return safe;
}

export function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      host === '169.254.169.254' ||
      /^172\.(1[6-9]|2[0-9]|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function parseTimeToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 0;
  return h * 60 + m;
}

export function isWithinSchedule(settings: ExamSettings, now: Date = new Date()): boolean {
  if (!settings.scheduleEnabled) return true;
  const currentMins = now.getHours() * 60 + now.getMinutes();
  const startMins = parseTimeToMinutes(settings.startTime);
  const endMins = parseTimeToMinutes(settings.endTime);

  if (startMins <= endMins) {
    return currentMins >= startMins && currentMins <= endMins;
  }
  // Overnight window (e.g., 22:00 - 06:00)
  return currentMins >= startMins || currentMins <= endMins;
}

export function getSecondsUntilCutoff(settings: ExamSettings, now: Date = new Date()): number | null {
  if (!settings.scheduleEnabled || !settings.hardCutoff) return null;
  const endMins = parseTimeToMinutes(settings.endTime);
  const target = new Date(now);
  target.setHours(Math.floor(endMins / 60), endMins % 60, 0, 0);
  const startMins = parseTimeToMinutes(settings.startTime);
  if (endMins < startMins && now.getHours() * 60 + now.getMinutes() >= startMins) {
    target.setDate(target.getDate() + 1);
  }
  return Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
}

export function formatTimeMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatClockHHMMSS(date: Date = new Date()): string {
  return date.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
}

// Deterministic SHA-256 hex digest using Web Crypto API
export async function sha256Hex(text: string): Promise<string> {
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(text);
    const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback deterministic hash when subtle crypto is unavailable
  let h1 = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h1 ^= text.charCodeAt(i);
    h1 = Math.imul(h1, 0x01000193);
  }
  return (h1 >>> 0).toString(16).padStart(8, '0');
}
