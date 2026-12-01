import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Home,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { StudentResult } from '../types/nusaquest';
import { downloadStudentDiscussionHtml } from '../utils/exportUtils';
import { formatTimeMMSS, isAttemptedAnswer } from '../utils/helpers';
import { CharacterAvatarSvg } from './ExpeditionArtwork';

interface ResultScreenProps {
  result: StudentResult;
  kkm: number;
  onBackHome: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'];

export const ResultScreen: React.FC<ResultScreenProps> = ({ result, kkm, onBackHome }) => {
  const [filter, setFilter] = useState<'all' | 'wrong' | 'correct'>('all');

  const workedAnswers = result.answers.filter(isAttemptedAnswer);
  const workedCorrectCount = workedAnswers.filter((ans) => ans.isCorrect).length;
  const workedWrongCount = workedAnswers.length - workedCorrectCount;

  const filteredAnswers = workedAnswers.filter((ans) => {
    if (filter === 'wrong') return !ans.isCorrect;
    if (filter === 'correct') return ans.isCorrect;
    return true;
  });

  const isPassed = result.status === 'TUNTAS';

  return (
    <div className="min-h-screen bg-[#FDF6E3] py-8 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Summary Card */}
        <section className="bg-[#1B4332] text-[#FDF6E3] rounded-2xl p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <CharacterAvatarSvg character={result.character} className="w-16 h-16 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#FDE68A] mb-1">
                  Laporan Hasil Ekspedisi TKA · {result.packageName}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold">{result.studentName}</h1>
                <p className="text-sm text-[#FDF6E3]/80 mt-1">
                  Kelas {result.className} · No. Absen/NIS {result.absen} · Durasi{' '}
                  <span className="font-mono tabular-nums">{formatTimeMMSS(result.durationSeconds)}</span>
                </p>
              </div>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-2xl px-6 py-4 text-center shrink-0">
              <p className="text-xs text-[#FDE68A] font-medium">Nilai Akhir</p>
              <p className="font-display text-4xl sm:text-5xl font-bold tabular-nums text-[#F59E0B] my-1">
                {result.score}
              </p>
              <div
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg ${
                  isPassed ? 'bg-emerald-500/20 text-emerald-200' : 'bg-red-500/25 text-red-200'
                }`}
              >
                {isPassed ? (
                  <>
                    <Award className="w-4 h-4" />
                    TUNTAS (KKM {kkm})
                  </>
                ) : (
                  <>
                    <RotateCcw className="w-4 h-4" />
                    REMEDIAL (KKM {kkm})
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-white/15 text-center">
            <div className="bg-white/5 rounded-xl py-3 px-2">
              <p className="text-xs text-[#FDF6E3]/70">Total Soal</p>
              <p className="font-display text-xl font-bold tabular-nums">{result.totalQuestions}</p>
            </div>
            <div className="bg-emerald-500/15 rounded-xl py-3 px-2">
              <p className="text-xs text-emerald-200">Benar</p>
              <p className="font-display text-xl font-bold tabular-nums text-emerald-300">
                {result.correctCount}
              </p>
            </div>
            <div className="bg-red-500/15 rounded-xl py-3 px-2">
              <p className="text-xs text-red-200">Salah</p>
              <p className="font-display text-xl font-bold tabular-nums text-red-300">
                {result.wrongCount}
              </p>
            </div>
          </div>
        </section>

        {/* Actions & Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-[#1B4332]/15 p-4 no-print">
          <div className="inline-flex items-center p-1 bg-[#FDF6E3] rounded-lg border border-[#1B4332]/10">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                filter === 'all' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]/75 hover:text-[#1B4332]'
              }`}
            >
              Semua ({workedAnswers.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('wrong')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                filter === 'wrong' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]/75 hover:text-[#1B4332]'
              }`}
            >
              Hanya Salah ({workedWrongCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                filter === 'correct' ? 'bg-[#1B4332] text-[#FDF6E3]' : 'text-[#1B4332]/75 hover:text-[#1B4332]'
              }`}
            >
              Hanya Benar ({workedCorrectCount})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadStudentDiscussionHtml(result)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#E9F5DB] hover:bg-[#D8F3DC] text-[#1B4332] transition-colors"
            >
              <Download className="w-4 h-4" />
              Unduh Pembahasan (.html)
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white border border-[#1B4332]/20 hover:bg-[#FDF6E3] text-[#1B4332] transition-colors"
            >
              <Printer className="w-4 h-4" />
              Cetak Hasil & Pembahasan
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#F59E0B] hover:bg-[#D97706] text-[#1B4332] transition-colors"
            >
              <Home className="w-4 h-4" />
              Kembali ke Beranda
            </button>
          </div>
        </div>

        {/* Question Review List */}
        <div className="space-y-4">
          <p className="text-xs font-medium text-[#1B4332]/75 px-1">
            Menampilkan pembahasan untuk <strong className="text-[#1B4332]">{workedAnswers.length} soal</strong> yang telah dikerjakan (dari {result.totalQuestions} soal pada paket ini).
          </p>
          {filteredAnswers.length === 0 ? (
            <div className="bg-white rounded-xl border border-[#1B4332]/15 p-6 text-center text-sm text-[#1B4332]/75">
              {workedAnswers.length === 0
                ? 'Belum ada soal yang dikerjakan pada sesi ini, sehingga tidak ada pembahasan yang ditampilkan.'
                : 'Tidak ada soal yang dikerjakan pada kategori filter ini.'}
            </div>
          ) : (
            filteredAnswers.map((ans, idx) => {
              const isMultiBs =
                ans.type === 'BS' && Array.isArray(ans.bsStatements) && ans.bsStatements.length > 0;
              const typeBadge = ans.isAnalyticalEssay
                ? 'PG Analitis'
                : isMultiBs
                  ? 'BS (3 Pernyataan)'
                  : ans.type;

              const selectedText =
                ans.selectedIndices.map((i) => `${LETTERS[i]}. ${ans.options[i] ?? ''}`).join('\n\n') ||
                'Tidak dijawab';
              const correctText = ans.correctIndices
                .map((i) => `${LETTERS[i]}. ${ans.options[i] ?? ''}`)
                .join('\n\n');

              return (
                <article
                  key={`${ans.questionId}-${idx}`}
                  className="bg-white rounded-2xl border border-[#1B4332]/15 p-5 sm:p-6 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1B4332]/75">
                      Butir #{idx + 1} · {typeBadge} · Level {ans.cognitiveLevel}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        ans.isCorrect ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {ans.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" /> BENAR
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" /> SALAH
                        </>
                      )}
                    </span>
                  </div>

                  {ans.stimulus && (
                    <blockquote className="bg-[#FDF6E3] border border-[#1B4332]/10 rounded-xl p-3.5 text-xs sm:text-sm text-[#1B4332]/85 leading-relaxed">
                      {ans.stimulus}
                    </blockquote>
                  )}

                  <p className="font-semibold text-sm sm:text-base text-[#1B4332] leading-relaxed">
                    {ans.questionText}
                  </p>

                  {isMultiBs && ans.bsStatements ? (
                    <div className="rounded-xl border border-[#1B4332]/15 overflow-hidden text-xs sm:text-sm">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FDF6E3] border-b border-[#1B4332]/15 font-bold text-[#1B4332]">
                            <th className="py-2 px-3 w-10 text-center">No</th>
                            <th className="py-2 px-3">Pernyataan</th>
                            <th className="py-2 px-3 w-28 text-center">Jawaban</th>
                            <th className="py-2 px-3 w-24 text-center">Kunci</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1B4332]/10">
                          {ans.bsStatements.map((st, sIdx) => {
                            const val = ans.selectedBsValues?.[sIdx] ?? null;
                            const ok = val === st.isTrue;
                            return (
                              <tr key={sIdx} className={ok ? 'bg-emerald-50/50' : 'bg-red-50/50'}>
                                <td className="py-2.5 px-3 text-center font-bold">{sIdx + 1}</td>
                                <td className="py-2.5 px-3 text-[#1B4332]">{st.text}</td>
                                <td
                                  className={`py-2.5 px-3 text-center font-bold ${
                                    ok ? 'text-emerald-700' : 'text-red-700'
                                  }`}
                                >
                                  {val === null ? 'Kosong' : val ? 'Benar' : 'Salah'}
                                </td>
                                <td className="py-2.5 px-3 text-center font-bold text-emerald-800">
                                  {st.isTrue ? 'Benar' : 'Salah'}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-3 text-xs sm:text-sm pt-1">
                      <div className="p-3 rounded-xl bg-[#FDF6E3]/60 border border-[#1B4332]/10">
                        <p className="font-bold text-[#1B4332]/70 mb-1">Jawaban Kamu:</p>
                        <p className="text-[#1B4332] whitespace-pre-line leading-relaxed">{selectedText}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                        <p className="font-bold text-emerald-800 mb-1">Kunci Jawaban:</p>
                        <p className="text-emerald-950 whitespace-pre-line leading-relaxed">{correctText}</p>
                      </div>
                    </div>
                  )}

                  <div className="bg-[#FFFBEB] border border-[#F59E0B]/30 rounded-xl p-3.5 text-xs sm:text-sm text-[#78350F] leading-relaxed">
                    <strong>Pembahasan:</strong> {ans.explanation}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
