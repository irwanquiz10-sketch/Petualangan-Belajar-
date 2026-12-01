import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Play,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { StudyMaterial } from '../types/nusaquest';
import { sanitizeUrl, toEmbeddableDriveUrl } from '../utils/helpers';

interface MaterialViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
  materials: StudyMaterial[];
  initialMaterialId?: string;
  initialMode?: 'interactive' | 'original';
  onProceedToExam: () => void;
}

function sanitizeSafeHtmlToNodes(rawHtml: string): string {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(rawHtml, 'text/html');
    const forbidden = doc.querySelectorAll('script, iframe, object, embed, style, link, meta');
    forbidden.forEach((el) => el.remove());

    const all = doc.body.querySelectorAll('*');
    all.forEach((el) => {
      for (const attr of Array.from(el.attributes)) {
        const name = attr.name.toLowerCase();
        const val = attr.value.trim().toLowerCase();
        if (name.startsWith('on')) {
          el.removeAttribute(attr.name);
        } else if ((name === 'href' || name === 'src') && !val.startsWith('http://') && !val.startsWith('https://')) {
          el.removeAttribute(attr.name);
        }
      }
      if (el.tagName.toLowerCase() === 'a') {
        el.setAttribute('rel', 'noopener noreferrer');
        el.setAttribute('target', '_blank');
      }
    });
    return doc.body.innerHTML;
  } catch {
    return '';
  }
}

export const MaterialViewerModal: React.FC<MaterialViewerModalProps> = ({
  isOpen,
  onClose,
  materials,
  initialMaterialId,
  initialMode = 'interactive',
  onProceedToExam,
}) => {
  const [selectedId, setSelectedId] = useState<string>(initialMaterialId || materials[0]?.id || '');
  const [mode, setMode] = useState<'interactive' | 'original'>(initialMode);
  const [fontScale, setFontScale] = useState<number>(100);
  const [openChapterIds, setOpenChapterIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      const targetId = initialMaterialId || materials[0]?.id || '';
      setSelectedId(targetId);
      setMode(initialMode);
      const target = materials.find((m) => m.id === targetId);
      if (target && target.chapters.length > 0) {
        setOpenChapterIds({ [target.chapters[0].id]: true });
      }
    }
  }, [isOpen, initialMaterialId, initialMode, materials]);

  const activeMaterial = useMemo(
    () => materials.find((m) => m.id === selectedId) || materials[0] || null,
    [materials, selectedId]
  );

  const sanitizedHtml = useMemo(() => {
    if (!activeMaterial?.htmlContent) return '';
    return sanitizeSafeHtmlToNodes(activeMaterial.htmlContent);
  }, [activeMaterial]);

  if (!isOpen) return null;

  const handleOpenAll = () => {
    if (!activeMaterial) return;
    const next: Record<string, boolean> = {};
    activeMaterial.chapters.forEach((c) => {
      next[c.id] = true;
    });
    setOpenChapterIds(next);
  };

  const handleCloseAll = () => {
    setOpenChapterIds({});
  };

  const toggleChapter = (id: string) => {
    setOpenChapterIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const renderOriginalDocument = () => {
    if (!activeMaterial) return null;

    if (activeMaterial.documentType === 'gdrive' && activeMaterial.documentUrl) {
      const embedUrl = toEmbeddableDriveUrl(activeMaterial.documentUrl);
      if (!embedUrl) {
        return <p className="text-sm text-red-700">Tautan dokumen tidak valid.</p>;
      }
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#1B4332]/75">
            <span>Pratinjau Google Drive / Dokumen Eksternal</span>
            <a
              href={embedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline"
            >
              Buka di tab baru <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <iframe
            src={embedUrl}
            title={activeMaterial.title}
            className="w-full h-[420px] rounded-xl border border-[#1B4332]/15 bg-white"
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </div>
      );
    }

    if (activeMaterial.documentType === 'pdf' && activeMaterial.documentUrl) {
      const safePdf = sanitizeUrl(activeMaterial.documentUrl);
      if (!safePdf) {
        return <p className="text-sm text-red-700">Berkas PDF tidak valid.</p>;
      }
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#1B4332]/75">
            <span>Dokumen PDF Asli (14 Halaman)</span>
            <a
              href={safePdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-[#1B4332] hover:underline"
            >
              Buka / Unduh PDF <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
          <iframe
            src={safePdf}
            title={activeMaterial.title}
            className="w-full h-[460px] rounded-xl border border-[#1B4332]/15 bg-white"
          />
        </div>
      );
    }

    if (activeMaterial.documentType === 'image' && activeMaterial.documentUrl) {
      const safeImg = sanitizeUrl(activeMaterial.documentUrl);
      if (!safeImg) {
        return <p className="text-sm text-red-700">Gambar materi tidak valid.</p>;
      }
      return (
        <div className="rounded-xl border border-[#1B4332]/15 bg-white p-3 flex justify-center">
          <img
            src={safeImg}
            alt={activeMaterial.title}
            referrerPolicy="no-referrer"
            className="max-h-[460px] w-auto rounded-lg object-contain"
          />
        </div>
      );
    }

    if (sanitizedHtml) {
      return (
        <div className="bg-white rounded-xl border border-[#1B4332]/15 p-6 overflow-x-auto">
          <div
            className="leading-relaxed text-[#1B4332] space-y-3 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_table]:w-full [&_table]:border-collapse [&_table]:text-xs [&_table]:sm:text-sm [&_table]:mt-3 [&_th]:bg-[#1B4332] [&_th]:text-[#FDF6E3] [&_th]:font-bold [&_th]:p-2.5 [&_th]:text-left [&_th]:border [&_th]:border-[#1B4332]/20 [&_td]:p-2.5 [&_td]:border [&_td]:border-[#1B4332]/15 [&_td]:align-top [&_tr:nth-child(even)_td]:bg-[#FDF6E3]/50"
            style={{ fontSize: `${fontScale}%` }}
            dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
          />
        </div>
      );
    }

    return (
      <div className="bg-white rounded-xl border border-[#1B4332]/15 p-6 text-sm text-[#1B4332]/75">
        Dokumen asli belum dilampirkan untuk materi ini. Gunakan mode Sajian Interaktif untuk membaca ringkasan bab.
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#081C15]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="material-viewer-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#FDE68A] font-medium">Pustaka Dual-Mode NusaQuest</p>
            <h2 id="material-viewer-title" className="font-display text-lg sm:text-xl font-bold truncate">
              {activeMaterial ? activeMaterial.title : 'Materi & Kisi-Kisi Ujian'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup viewer materi"
            className="p-2 rounded-lg text-[#FDF6E3]/80 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Body: Left Navigation + Right Reading Area */}
        <div className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
          {/* Left Navigation Sidebar */}
          <aside
            aria-label="Navigasi Materi dan Kisi-Kisi"
            className="md:w-64 lg:w-72 shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#1B4332]/15 flex flex-col min-h-0"
          >
            <div className="px-4 py-2.5 border-b border-[#1B4332]/10 hidden md:flex items-center justify-between bg-[#FDF6E3]/50 shrink-0">
              <span className="text-xs font-bold text-[#1B4332]">Navigasi Dokumen</span>
              <span className="text-[11px] font-semibold text-[#1B4332]/65">
                {materials.length} Item
              </span>
            </div>

            <nav className="p-2.5 sm:p-3 flex md:flex-col gap-2 overflow-x-auto md:overflow-x-hidden md:overflow-y-auto">
              {materials.map((mat) => {
                const active = mat.id === activeMaterial?.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(mat.id);
                      if (mat.chapters[0]) {
                        setOpenChapterIds({ [mat.chapters[0].id]: true });
                      }
                    }}
                    className={`text-left px-3 py-2.5 rounded-xl border transition-all shrink-0 md:shrink w-56 md:w-full ${
                      active
                        ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332] shadow-sm'
                        : 'bg-[#FDF6E3]/60 text-[#1B4332] border-[#1B4332]/15 hover:bg-[#E9F5DB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${
                          active
                            ? 'bg-[#F59E0B] text-[#1B4332]'
                            : mat.category === 'Kisi-Kisi'
                            ? 'bg-[#FEF3C7] text-[#92400E]'
                            : 'bg-[#E9F5DB] text-[#1B4332]'
                        }`}
                      >
                        {mat.category}
                      </span>
                      <span
                        className={`text-[11px] font-medium ${
                          active ? 'text-[#FDE68A]' : 'text-[#1B4332]/60'
                        }`}
                      >
                        {mat.chapters.length} Bagian
                      </span>
                    </div>
                    <p className="text-xs font-semibold leading-snug line-clamp-2">{mat.title}</p>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Content Column */}
          <div className="flex-1 min-w-0 min-h-0 flex flex-col">
            {/* Mode & Text Controls Toolbar */}
            <div className="px-5 sm:px-6 py-3 bg-[#FDF6E3] border-b border-[#1B4332]/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="inline-flex items-center p-1 rounded-lg bg-white border border-[#1B4332]/15">
                <button
                  type="button"
                  onClick={() => setMode('interactive')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    mode === 'interactive'
                      ? 'bg-[#1B4332] text-[#FDF6E3]'
                      : 'text-[#1B4332]/75 hover:text-[#1B4332]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  Sajian Interaktif
                </button>
                <button
                  type="button"
                  onClick={() => setMode('original')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    mode === 'original'
                      ? 'bg-[#1B4332] text-[#FDF6E3]'
                      : 'text-[#1B4332]/75 hover:text-[#1B4332]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Dokumen Asli
                </button>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                {mode === 'interactive' && activeMaterial && activeMaterial.chapters.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleOpenAll}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#E9F5DB] transition-colors"
                    >
                      Buka Semua
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseAll}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#1B4332]/15 text-[#1B4332] hover:bg-[#E9F5DB] transition-colors"
                    >
                      Tutup Semua
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-white border border-[#1B4332]/15 rounded-lg px-1.5 py-1">
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.max(85, s - 10))}
                    aria-label="Perkecil ukuran teks"
                    className="px-2 py-0.5 rounded text-xs font-bold text-[#1B4332] hover:bg-[#FDF6E3] inline-flex items-center gap-1"
                  >
                    <ZoomOut className="w-3.5 h-3.5" />
                    A-
                  </button>
                  <span className="text-xs font-mono tabular-nums text-[#1B4332]/70 px-1">{fontScale}%</span>
                  <button
                    type="button"
                    onClick={() => setFontScale((s) => Math.min(140, s + 10))}
                    aria-label="Perbesar ukuran teks"
                    className="px-2 py-0.5 rounded text-xs font-bold text-[#1B4332] hover:bg-[#FDF6E3] inline-flex items-center gap-1"
                  >
                    A+
                    <ZoomIn className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
              {!activeMaterial ? (
                <p className="text-sm text-[#1B4332]/75">Belum ada materi tersimpan.</p>
              ) : mode === 'interactive' ? (
                <div className="space-y-3" style={{ fontSize: `${fontScale}%` }}>
                  <p className="text-sm text-[#1B4332]/85 leading-relaxed bg-white p-4 rounded-xl border border-[#1B4332]/10">
                    {activeMaterial.description}
                  </p>

                  {activeMaterial.chapters.length === 0 ? (
                    <div className="bg-white p-5 rounded-xl border border-[#1B4332]/10 text-sm text-[#1B4332]/80">
                      Materi ini tersedia dalam mode <strong>Dokumen Asli</strong>. Silakan beralih tab di atas untuk melihatnya.
                    </div>
                  ) : (
                    activeMaterial.chapters.map((chapter, idx) => {
                      const isOpenAcc = !!openChapterIds[chapter.id];
                      return (
                        <div
                          key={chapter.id}
                          className="bg-white rounded-xl border border-[#1B4332]/15 overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => toggleChapter(chapter.id)}
                            className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[#FDF6E3]/50 transition-colors"
                          >
                            <div>
                              <span className="text-xs font-semibold text-[#D97706]">Bagian {idx + 1}</span>
                              <h3 className="font-display text-base sm:text-lg font-bold text-[#1B4332]">
                                {chapter.title}
                              </h3>
                            </div>
                            {isOpenAcc ? (
                              <ChevronUp className="w-5 h-5 text-[#1B4332] shrink-0" />
                            ) : (
                              <ChevronDown className="w-5 h-5 text-[#1B4332] shrink-0" />
                            )}
                          </button>

                          {isOpenAcc && (
                            <div className="px-5 pb-5 pt-2 border-t border-[#1B4332]/10 space-y-3">
                              <p className="leading-relaxed text-[#1B4332]/90">{chapter.summary}</p>
                              {chapter.keyPoints.length > 0 && (
                                <div className="bg-[#E9F5DB]/55 rounded-lg p-4">
                                  <p className="text-xs font-bold text-[#1B4332] mb-2">Poin Penting Ekspedisi:</p>
                                  <ul className="list-disc pl-5 space-y-1.5 text-[#1B4332]/90">
                                    {chapter.keyPoints.map((kp, i) => (
                                      <li key={i}>{kp}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                renderOriginalDocument()
              )}
            </div>
          </div>
        </div>

        {/* Footer Action */}
        <div className="px-5 sm:px-6 py-4 bg-white border-t border-[#1B4332]/10 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#1B4332]/75">
            Sudah siap menghadapi Kotak Prasasti HOTS?
          </p>
          <button
            type="button"
            onClick={onProceedToExam}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] font-bold text-sm transition-colors whitespace-nowrap"
          >
            <Play className="w-4 h-4 fill-current" />
            Lanjut ke Login Ujian
          </button>
        </div>
      </div>
    </div>
  );
};
