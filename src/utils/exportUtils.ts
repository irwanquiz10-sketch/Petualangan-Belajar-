import * as XLSX from 'xlsx';
import { ExamPackage, StudentResult, TkaQuestion } from '../types/nusaquest';
import { escapeHtml, formatTimeMMSS } from './helpers';

export interface ItemAnalysisRow {
  no: number;
  questionId: string;
  topic: string;
  type: string;
  cognitiveLevel: string;
  questionPreview: string;
  totalAnswered: number;
  correctCount: number;
  absorptionRate: number;
  difficulty: 'Mudah' | 'Sedang' | 'Sukar' | 'Belum Ada Data';
}

export function computeItemAnalysis(pkg: ExamPackage, results: StudentResult[]): ItemAnalysisRow[] {
  const pkgResults = results.filter((r) => r.packageId === pkg.id);
  return pkg.questions.map((q, index) => {
    let totalAnswered = 0;
    let correctCount = 0;

    for (const res of pkgResults) {
      const found = res.answers.find((a) => a.questionId === q.id);
      if (found) {
        totalAnswered++;
        if (found.isCorrect) correctCount++;
      }
    }

    const absorptionRate = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;
    let difficulty: ItemAnalysisRow['difficulty'] = 'Belum Ada Data';
    if (totalAnswered > 0) {
      if (absorptionRate >= 70) difficulty = 'Mudah';
      else if (absorptionRate >= 31) difficulty = 'Sedang';
      else difficulty = 'Sukar';
    }

    return {
      no: index + 1,
      questionId: q.id,
      topic: q.topic,
      type: q.type,
      cognitiveLevel: q.cognitiveLevel,
      questionPreview: q.question.slice(0, 90) + (q.question.length > 90 ? '...' : ''),
      totalAnswered,
      correctCount,
      absorptionRate,
      difficulty,
    };
  });
}

export function downloadExcelTemplate(): void {
  const rows = [
    {
      Tipe: 'PG',
      Level_Kognitif: 'C4',
      Topik: 'Kerajaan Maritim Nusantara',
      Stimulus: 'Prasasti Kedukan Bukit (683 M) mencatat perjalanan suci Dapunta Hyang dengan ribuan prajurit menaklukkan wilayah strategis di Selat Malaka.',
      Pertanyaan: 'Mengapa letak geografis Palembang sangat menentukan kejayaan Sriwijaya sebagai kerajaan maritim?',
      Opsi_A: 'Dekat dengan jalur pelayaran internasional Tiongkok dan India',
      Opsi_B: 'Memiliki lahan pertanian padi terluas di Asia Tenggara',
      Opsi_C: 'Terisolasi dari pengaruh perdagangan luar negeri',
      Opsi_D: 'Berada di puncak pegunungan yang sulit diakses kapal',
      Opsi_E: 'Didukung penuh oleh armada darat kerajaan pedalaman',
      Kunci_Jawaban: 'A',
      Pembahasan: 'Letak strategis dekat Selat Malaka menjadikan Sriwijaya pengendali jalur perdagangan laut internasional antara India dan Tiongkok.',
    },
    {
      Tipe: 'PGK',
      Level_Kognitif: 'C5',
      Topik: 'Pergerakan Nasional',
      Stimulus: 'Kongres Pemuda II tahun 1928 menghasilkan ikrar Sumpah Pemuda yang menyatukan berbagai organisasi kedaerahan.',
      Pertanyaan: 'Pilih dua dampak strategis Sumpah Pemuda 1928 terhadap arah perjuangan kemerdekaan Indonesia!',
      Opsi_A: 'Mengubah perjuangan bersifat kedaerahan menjadi persatuan nasional',
      Opsi_B: 'Mengukuhkan bahasa Indonesia sebagai bahasa pemersatu bangsa',
      Opsi_C: 'Membubarkan seluruh partai politik yang ada di Hindia Belanda',
      Opsi_D: 'Meminta Belanda segera menyerahkan wilayah Papua pada 1928',
      Opsi_E: 'Menggantikan sistem kerajaan di seluruh Nusantara menjadi federasi',
      Kunci_Jawaban: 'A,B',
      Pembahasan: 'Sumpah Pemuda menyatukan gerakan pemuda lintas daerah dan meneguhkan bahasa Indonesia sebagai identitas nasional.',
    },
    {
      Tipe: 'BS',
      Level_Kognitif: 'C4',
      Topik: 'Diplomasi Awal Kemerdekaan',
      Stimulus: 'Perjanjian Linggarjati (1947) mengakui kekuasaan de facto Republik Indonesia atas Jawa, Madura, dan Sumatra.',
      Pertanyaan: 'Pernyataan: Perjanjian Linggarjati memperluas wilayah kedaulatan de facto RI hingga mencakup seluruh Kalimantan dan Sulawesi.',
      Opsi_A: 'Benar',
      Opsi_B: 'Salah',
      Opsi_C: '',
      Opsi_D: '',
      Opsi_E: '',
      Kunci_Jawaban: 'B',
      Pembahasan: 'Pernyataan salah karena Linggarjati hanya mengakui wilayah de facto Jawa, Madura, dan Sumatra.',
    },
  ];
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Template_Soal_TKA');
  XLSX.writeFile(wb, 'Template_Soal_NusaQuest_TKA.xlsx');
}

export function exportPackageToExcel(pkg: ExamPackage): void {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const rows = pkg.questions.map((q, idx) => ({
    No: idx + 1,
    Tipe: q.type,
    Level_Kognitif: q.cognitiveLevel,
    Topik: q.topic,
    Stimulus: q.stimulus,
    Pertanyaan: q.question,
    Opsi_A: q.options[0] ?? '',
    Opsi_B: q.options[1] ?? '',
    Opsi_C: q.options[2] ?? '',
    Opsi_D: q.options[3] ?? '',
    Opsi_E: q.options[4] ?? '',
    Kunci_Jawaban: q.correctIndices.map((i) => letters[i] ?? '').filter(Boolean).join(','),
    Pembahasan: q.explanation,
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, pkg.code.slice(0, 30));
  XLSX.writeFile(wb, `Paket_${pkg.code}_NusaQuest_TKA.xlsx`);
}

export function exportResultsToExcel(results: StudentResult[]): void {
  const rows = results.map((r, idx) => ({
    No: idx + 1,
    Nama_Siswa: r.studentName,
    Kelas: r.className,
    Absen_NIS: r.absen,
    Karakter: r.character,
    Paket_Soal: r.packageName,
    Benar: r.correctCount,
    Salah: r.wrongCount,
    Total_Soal: r.totalQuestions,
    Nilai_Akhir: r.score,
    Status_KKM_75: r.status,
    Durasi: formatTimeMMSS(r.durationSeconds),
    Waktu_Selesai: new Date(r.completedAt).toLocaleString('id-ID'),
  }));
  const ws = XLSX.utils.json_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Rekap_Nilai_TKA');
  XLSX.writeFile(wb, 'Rekap_Nilai_NusaQuest_TKA.xlsx');
}

export function exportResultsToCsv(results: StudentResult[]): void {
  const headers = [
    'No',
    'Nama Siswa',
    'Kelas',
    'No Absen/NIS',
    'Paket Soal',
    'Benar',
    'Salah',
    'Total Soal',
    'Nilai Akhir',
    'Status',
    'Durasi',
    'Waktu Selesai',
  ];
  const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map(escapeCsv).join(','),
    ...results.map((r, i) =>
      [
        i + 1,
        r.studentName,
        r.className,
        r.absen,
        r.packageName,
        r.correctCount,
        r.wrongCount,
        r.totalQuestions,
        r.score,
        r.status,
        formatTimeMMSS(r.durationSeconds),
        new Date(r.completedAt).toLocaleString('id-ID'),
      ]
        .map(escapeCsv)
        .join(',')
    ),
  ];
  triggerDownload(lines.join('\n'), 'Rekap_Nilai_NusaQuest_TKA.csv', 'text/csv;charset=utf-8;');
}

export function exportResultsToWord(results: StudentResult[]): void {
  const rowsHtml = results
    .map(
      (r, idx) => `
      <tr>
        <td>${idx + 1}</td>
        <td>${escapeHtml(r.studentName)}</td>
        <td>${escapeHtml(r.className)}</td>
        <td>${escapeHtml(r.absen)}</td>
        <td>${escapeHtml(r.packageName)}</td>
        <td>${r.correctCount}/${r.totalQuestions}</td>
        <td><strong>${r.score}</strong></td>
        <td>${escapeHtml(r.status)}</td>
        <td>${escapeHtml(formatTimeMMSS(r.durationSeconds))}</td>
      </tr>`
    )
    .join('');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<title>Rekap Nilai NusaQuest TKA</title>
<style>
  body { font-family: Arial, sans-serif; color: #1B4332; }
  h1 { font-size: 18pt; margin-bottom: 4px; }
  p { font-size: 10pt; color: #4b5563; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 10pt; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
  th { background-color: #1B4332; color: #ffffff; }
</style>
</head>
<body>
  <h1>Laporan Rekap Hasil Ujian NusaQuest TKA (KKM 75)</h1>
  <p>Dicetak pada: ${escapeHtml(new Date().toLocaleString('id-ID'))} | Total Peserta: ${results.length}</p>
  <table>
    <thead>
      <tr>
        <th>No</th>
        <th>Nama Siswa</th>
        <th>Kelas</th>
        <th>No. Absen/NIS</th>
        <th>Paket</th>
        <th>Benar</th>
        <th>Nilai</th>
        <th>Status</th>
        <th>Durasi</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
</body>
</html>`;

  triggerDownload(html, 'Rekap_Nilai_NusaQuest_TKA.doc', 'application/msword;charset=utf-8;');
}

export function exportItemAnalysisToExcel(pkgName: string, rows: ItemAnalysisRow[]): void {
  const sheetRows = rows.map((r) => ({
    No: r.no,
    Topik: r.topic,
    Tipe: r.type,
    Level: r.cognitiveLevel,
    Ringkasan_Soal: r.questionPreview,
    Jumlah_Dijawab: r.totalAnswered,
    Jumlah_Benar: r.correctCount,
    Daya_Serap_Persen: `${r.absorptionRate}%`,
    Kategori_Kesukaran: r.difficulty,
  }));
  const ws = XLSX.utils.json_to_sheet(sheetRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Analisis_Butir');
  XLSX.writeFile(wb, `Analisis_Butir_${pkgName.replace(/\s+/g, '_')}.xlsx`);
}

export function exportItemAnalysisToCsv(pkgName: string, rows: ItemAnalysisRow[]): void {
  const headers = ['No', 'Topik', 'Tipe', 'Level', 'Ringkasan Soal', 'Dijawab', 'Benar', 'Daya Serap (%)', 'Kesukaran'];
  const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
  const lines = [
    headers.map(escapeCsv).join(','),
    ...rows.map((r) =>
      [r.no, r.topic, r.type, r.cognitiveLevel, r.questionPreview, r.totalAnswered, r.correctCount, r.absorptionRate, r.difficulty]
        .map(escapeCsv)
        .join(',')
    ),
  ];
  triggerDownload(lines.join('\n'), `Analisis_Butir_${pkgName.replace(/\s+/g, '_')}.csv`, 'text/csv;charset=utf-8;');
}

export function downloadStudentDiscussionHtml(result: StudentResult): void {
  const letters = ['A', 'B', 'C', 'D', 'E'];
  const itemsHtml = result.answers
    .map((ans, idx) => {
      const selectedStr = ans.selectedIndices.map((i) => `${letters[i]}. ${ans.options[i] ?? ''}`).join('; ') || 'Tidak dijawab';
      const correctStr = ans.correctIndices.map((i) => `${letters[i]}. ${ans.options[i] ?? ''}`).join('; ');
      return `
      <div class="card ${ans.isCorrect ? 'ok' : 'bad'}">
        <div class="meta">Soal #${idx + 1} • ${escapeHtml(ans.type)} • Level ${escapeHtml(ans.cognitiveLevel)} • <strong>${ans.isCorrect ? 'BENAR' : 'SALAH'}</strong></div>
        ${ans.stimulus ? `<blockquote class="stimulus">${escapeHtml(ans.stimulus)}</blockquote>` : ''}
        <p class="question">${escapeHtml(ans.questionText)}</p>
        <p><strong>Jawaban Kamu:</strong> ${escapeHtml(selectedStr)}</p>
        <p><strong>Kunci Jawaban:</strong> ${escapeHtml(correctStr)}</p>
        <div class="explain"><strong>Pembahasan:</strong> ${escapeHtml(ans.explanation)}</div>
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Pembahasan Ujian TKA - ${escapeHtml(result.studentName)}</title>
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #FDF6E3; color: #1B4332; max-width: 860px; margin: 24px auto; padding: 16px; }
    .header { background: #1B4332; color: #FDF6E3; padding: 24px; border-radius: 16px; margin-bottom: 24px; }
    .header h1 { margin: 0 0 8px 0; font-size: 24px; }
    .score { font-size: 32px; font-weight: bold; color: #F59E0B; }
    .card { background: #ffffff; border: 1px solid #d1d5db; border-radius: 12px; padding: 18px; margin-bottom: 16px; }
    .card.ok { border-color: #10b981; }
    .card.bad { border-color: #ef4444; }
    .meta { font-size: 12px; color: #4b5563; margin-bottom: 8px; }
    .stimulus { background: #f8fafc; padding: 10px 14px; border-radius: 8px; margin: 8px 0; font-style: italic; }
    .question { font-weight: 600; font-size: 15px; margin: 10px 0; }
    .explain { background: #fef3c7; padding: 10px 14px; border-radius: 8px; margin-top: 10px; font-size: 14px; }
  </style>
</head>
<body>
  <div class="header">
    <h1>Laporan Hasil & Pembahasan NusaQuest TKA</h1>
    <p>Nama: <strong>${escapeHtml(result.studentName)}</strong> | Kelas: <strong>${escapeHtml(result.className)}</strong> | Absen/NIS: <strong>${escapeHtml(result.absen)}</strong></p>
    <p>Paket: ${escapeHtml(result.packageName)} | Durasi: ${escapeHtml(formatTimeMMSS(result.durationSeconds))} | Status: <strong>${escapeHtml(result.status)} (KKM 75)</strong></p>
    <div class="score">Nilai Akhir: ${result.score} (${result.correctCount}/${result.totalQuestions} Benar)</div>
  </div>
  ${itemsHtml}
</body>
</html>`;

  triggerDownload(html, `Pembahasan_TKA_${result.studentName.replace(/\s+/g, '_')}.html`, 'text/html;charset=utf-8;');
}

export async function parseImportedQuestionsFile(file: File): Promise<TkaQuestion[]> {
  const name = file.name.toLowerCase();
  if (name.endsWith('.json')) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.questions) ? parsed.questions : [];
    return arr.map((item: Partial<TkaQuestion>, idx: number) => ({
      id: item.id || `imp-${Date.now()}-${idx}`,
      type: (['PG', 'PGK', 'BS'].includes(String(item.type)) ? item.type : 'PG') as TkaQuestion['type'],
      cognitiveLevel: (['C4', 'C5', 'C6'].includes(String(item.cognitiveLevel)) ? item.cognitiveLevel : 'C4') as TkaQuestion['cognitiveLevel'],
      topic: String(item.topic || 'Sejarah Nusantara'),
      stimulus: String(item.stimulus || ''),
      question: String(item.question || 'Pertanyaan tanpa judul'),
      options: Array.isArray(item.options) && item.options.length > 0 ? item.options.map(String) : ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D'],
      correctIndices: Array.isArray(item.correctIndices) && item.correctIndices.length > 0 ? item.correctIndices.map(Number) : [0],
      explanation: String(item.explanation || 'Pembahasan belum tersedia.'),
    }));
  }

  // .xlsx, .xls, or .csv via SheetJS
  const data = await file.arrayBuffer();
  const workbook = XLSX.read(data, { type: 'array' });
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(firstSheet, { defval: '' });

  const letterToIdx: Record<string, number> = { A: 0, B: 1, C: 2, D: 3, E: 4 };
  return rows
    .filter((row) => String(row.Pertanyaan || row.pertanyaan || '').trim().length > 0)
    .map((row, idx) => {
      const rawType = String(row.Tipe || row.tipe || 'PG').trim().toUpperCase();
      const type: TkaQuestion['type'] = rawType === 'PGK' || rawType === 'BS' ? rawType : 'PG';
      const rawLevel = String(row.Level_Kognitif || row.level || 'C4').trim().toUpperCase();
      const cognitiveLevel: TkaQuestion['cognitiveLevel'] =
        rawLevel === 'C5' || rawLevel === 'C6' ? rawLevel : 'C4';

      const optsRaw = [row.Opsi_A, row.Opsi_B, row.Opsi_C, row.Opsi_D, row.Opsi_E]
        .map((v) => String(v ?? '').trim())
        .filter((v) => v.length > 0);
      const options =
        type === 'BS' && optsRaw.length < 2 ? ['Benar', 'Salah'] : optsRaw.length >= 2 ? optsRaw : ['Opsi A', 'Opsi B', 'Opsi C', 'Opsi D'];

      const rawKey = String(row.Kunci_Jawaban || row.kunci || 'A').trim().toUpperCase();
      let correctIndices: number[] = [];
      if (rawKey === 'BENAR') correctIndices = [0];
      else if (rawKey === 'SALAH') correctIndices = [1];
      else {
        correctIndices = rawKey
          .split(/[,;\s]+/)
          .map((k) => letterToIdx[k])
          .filter((n) => typeof n === 'number' && n >= 0 && n < options.length);
      }
      if (correctIndices.length === 0) correctIndices = [0];

      return {
        id: `xls-${Date.now()}-${idx}`,
        type,
        cognitiveLevel,
        topic: String(row.Topik || row.topik || 'Topik TKA').trim(),
        stimulus: String(row.Stimulus || row.stimulus || '').trim(),
        question: String(row.Pertanyaan || row.pertanyaan || '').trim(),
        options,
        correctIndices,
        explanation: String(row.Pembahasan || row.pembahasan || 'Pembahasan belum diisi.').trim(),
      };
    });
}

function triggerDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
