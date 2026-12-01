import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock, XCircle, ZoomIn, ZoomOut, ArrowRight } from 'lucide-react';
import { AnsweredRecord, TkaQuestion } from '../types/nusaquest';
import { toneAudio } from '../utils/audio';

interface QuestionModalProps {
  question: TkaQuestion | null;
  questionNumber: number;
  totalQuestions: number;
  onComplete: (record: AnsweredRecord) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const QuestionModal: React.FC<QuestionModalProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onComplete,
}) => {
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [zoomPercent, setZoomPercent] = useState(100);

  useEffect(() => {
    setSelectedIndices([]);
    setLocked(false);
    setIsCorrect(false);
  }, [question?.id]);

  if (!question) return null;

  const isMulti = question.type === 'PGK';

  const handleSelect = (idx: number) => {
    if (locked) return;
    if (isMulti) {
      setSelectedIndices((prev) =>
        prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx].sort((a, b) => a - b)
      );
    } else {
      setSelectedIndices([idx]);
    }
  };

  const handleLockAnswer = () => {
    if (locked || selectedIndices.length === 0) return;

    const sortedSelected = [...selectedIndices].sort((a, b) => a - b);
    const sortedCorrect = [...question.correctIndices].sort((a, b) => a - b);
    const matched =
      sortedSelected.length === sortedCorrect.length &&
      sortedSelected.every((val, i) => val === sortedCorrect[i]);

    setIsCorrect(matched);
    setLocked(true);

    if (matched) {
      void toneAudio.playCorrect();
    } else {
      void toneAudio.playWrong();
    }
  };

  const handleContinue = () => {
    onComplete({
      questionId: question.id,
      questionText: question.question,
      stimulus: question.stimulus,
      type: question.type,
      cognitiveLevel: question.cognitiveLevel,
      options: question.options,
      correctIndices: question.correctIndices,
      selectedIndices,
      isCorrect,
      explanation: question.explanation,
    });
  };

  const typeLabel =
    question.type === 'PG'
      ? 'Pilihan Ganda'
      : question.type === 'PGK'
        ? 'Pilihan Ganda Kompleks (Pilih lebih dari satu)'
        : 'Benar / Salah';

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-5 bg-[#081C15]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="question-modal-title"
    >
      <div className="bg-[#FDF6E3] border-2 border-[#F59E0B] rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#1B4332] text-[#FDF6E3] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-[#FDE68A] font-medium">
              Prasasti Soal {questionNumber}/{totalQuestions} · {question.cognitiveLevel} · {question.topic}
            </p>
            <h2 id="question-modal-title" className="font-display text-base sm:text-lg font-bold">
              {typeLabel}
            </h2>
          </div>

          <div className="flex items-center gap-1 bg-white/10 rounded-lg px-1.5 py-1 shrink-0">
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.max(85, z - 10))}
              aria-label="Perkecil teks soal"
              className="px-2 py-1 rounded text-xs font-semibold hover:bg-white/15 inline-flex items-center gap-1"
            >
              <ZoomOut className="w-3.5 h-3.5" />-
            </button>
            <span className="text-xs font-mono tabular-nums px-1">{zoomPercent}%</span>
            <button
              type="button"
              onClick={() => setZoomPercent((z) => Math.min(135, z + 10))}
              aria-label="Perbesar teks soal"
              className="px-2 py-1 rounded text-xs font-semibold hover:bg-white/15 inline-flex items-center gap-1"
            >
              <ZoomIn className="w-3.5 h-3.5" />+
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4" style={{ fontSize: `${zoomPercent}%` }}>
          {question.stimulus && (
            <div className="bg-white rounded-xl border border-[#1B4332]/15 p-4 text-sm leading-relaxed text-[#1B4332]/90">
              <p className="text-[11px] font-bold text-[#D97706] uppercase tracking-wider mb-1">
                Stimulus Sejarah
              </p>
              <p>{question.stimulus}</p>
            </div>
          )}

          <p className="text-base font-semibold text-[#1B4332] leading-relaxed">{question.question}</p>

          <div className="space-y-2.5">
            {question.options.map((opt, idx) => {
              const isSelected = selectedIndices.includes(idx);
              const isKey = question.correctIndices.includes(idx);

              let optionStyle =
                'bg-white border-[#1B4332]/15 text-[#1B4332] hover:border-[#1B4332]/60';
              if (!locked && isSelected) {
                optionStyle = 'bg-[#FEF3C7] border-[#F59E0B] text-[#1B4332] ring-2 ring-[#F59E0B]/40';
              } else if (locked) {
                if (isKey) {
                  optionStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                } else if (isSelected && !isKey) {
                  optionStyle = 'bg-red-50 border-red-500 text-red-950';
                } else {
                  optionStyle = 'bg-white/70 border-[#1B4332]/10 text-[#1B4332]/60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={locked}
                  onClick={() => handleSelect(idx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-start gap-3 ${optionStyle}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border ${
                      isSelected
                        ? 'bg-[#1B4332] text-[#FDF6E3] border-[#1B4332]'
                        : 'bg-[#FDF6E3] text-[#1B4332] border-[#1B4332]/20'
                    }`}
                  >
                    {question.type === 'BS' ? (idx === 0 ? 'B' : 'S') : LETTERS[idx] || idx + 1}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed">{opt}</span>
                  {locked && isKey && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                  {locked && isSelected && !isKey && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {locked && (
            <div
              className={`rounded-xl p-4 border ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-red-50 border-red-300 text-red-950'
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1.5">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    <span>Jawaban Tepat! Poin Ekspedisi Bertambah</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-red-700" />
                    <span>Jawaban Kurang Tepat — Pelajari Pembahasan</span>
                  </>
                )}
              </div>
              <p className="text-sm leading-relaxed opacity-90">{question.explanation}</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 bg-white border-t border-[#1B4332]/10 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-[#1B4332]/70">
            {locked
              ? 'Klik lanjut untuk kembali ke arena platformer.'
              : isMulti
                ? `Terpilih ${selectedIndices.length} opsi.`
                : 'Pilih satu jawaban lalu kunci jawaban.'}
          </p>

          {!locked ? (
            <button
              type="button"
              disabled={selectedIndices.length === 0}
              onClick={handleLockAnswer}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F59E0B] hover:bg-[#D97706] disabled:bg-gray-200 disabled:text-gray-400 text-[#1B4332] font-bold text-sm transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4" />
              Kunci Jawaban
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1B4332] hover:bg-[#143326] text-[#FDF6E3] font-bold text-sm transition-colors whitespace-nowrap"
            >
              Lanjut Petualangan
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
