import React, { useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { GlossaryCard } from '../types/nusaquest';

interface GlossaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: GlossaryCard[];
}

export const GlossaryModal: React.FC<GlossaryModalProps> = ({ isOpen, onClose, cards }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = cards.filter(
    (c) =>
      c.term.toLowerCase().includes(query.toLowerCase()) ||
      c.era.toLowerCase().includes(query.toLowerCase()) ||
      c.summary.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#081C15]/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="glossary-modal-title"
    >
      <div className="bg-[#FDF6E3] border border-[#1B4332]/20 rounded-2xl max-w-4xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-[#1B4332] text-[#FDF6E3] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <BookMarked className="w-5 h-5 text-[#F59E0B]" />
            <h2 id="glossary-modal-title" className="font-display text-xl font-bold">
              Kartu Ringkasan Konsep Kunci Sejarah
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup kartu ringkasan"
            className="p-2 rounded-lg text-[#FDF6E3]/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-3 bg-white border-b border-[#1B4332]/10">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#1B4332]/50 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari konsep atau periode sejarah..."
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#1B4332]/20 bg-[#FDF6E3]/40 focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 grid sm:grid-cols-2 gap-4">
          {filtered.length === 0 ? (
            <p className="text-sm text-[#1B4332]/70 col-span-full">Tidak ada kartu yang cocok dengan pencarian.</p>
          ) : (
            filtered.map((card) => (
              <article
                key={card.id}
                className="bg-white rounded-xl border border-[#1B4332]/15 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-semibold text-[#D97706] mb-1">{card.era}</p>
                  <h3 className="font-display text-lg font-bold text-[#1B4332] mb-2">{card.term}</h3>
                  <p className="text-sm text-[#1B4332]/85 leading-relaxed">{card.summary}</p>
                </div>
                <div className="pt-3 border-t border-[#1B4332]/10 text-xs text-[#1B4332]/80 leading-relaxed">
                  <strong className="text-[#1B4332]">Signifikansi TKA:</strong> {card.significance}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
