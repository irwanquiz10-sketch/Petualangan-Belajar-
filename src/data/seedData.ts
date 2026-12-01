import { ExamPackage, ExamSettings, GlossaryCard, StudyMaterial } from '../types/nusaquest';
import { PAKET_2_QUESTIONS } from './paket2Data';
import { PAKET_3_QUESTIONS } from './paket3Data';
import { PAKET_4_QUESTIONS } from './paket4Data';

export const DEFAULT_EXAM_SETTINGS: ExamSettings = {
  durationMinutes: 60,
  scheduleEnabled: false,
  startTime: '07:00',
  endTime: '17:00',
  hardCutoff: false,
  shuffleOptions: true,
  questionsPerSession: 0,
  kkm: 75,
};

export const SEED_PACKAGES: ExamPackage[] = [
  {
    id: 'pkg-2',
    code: 'PKT-2',
    name: 'Paket 2 — Soal Sejarah Kelas X Semester 1 (HOTS C5–C6)',
    description:
      'Paket lengkap 40 butir HOTS C5–C6: 27 Pilihan Ganda, 5 Pilihan Ganda Kompleks, 5 Benar-Salah (3 pernyataan/butir), dan 3 Pilihan Ganda Analitis (konversi Uraian).',
    active: true,
    questions: PAKET_2_QUESTIONS,
  },
  {
    id: 'pkg-3',
    code: 'PKT-3',
    name: 'Paket 3 — Soal Sejarah Kelas X Semester 1 (HOTS C5–C6)',
    description:
      'Paket lengkap 40 butir HOTS C5–C6 dengan stimulus baru: 27 Pilihan Ganda, 5 Pilihan Ganda Kompleks, 5 Benar-Salah (3 pernyataan/butir), dan 3 Pilihan Ganda Analitis (konversi Uraian).',
    active: true,
    questions: PAKET_3_QUESTIONS,
  },
  {
    id: 'pkg-4',
    code: 'PKT-4',
    name: 'Paket 4 — Soal Sejarah Kelas X Semester 1 (HOTS C5–C6)',
    description:
      'Paket lengkap 40 butir HOTS C5–C6 variasi baru: 27 Pilihan Ganda, 5 Pilihan Ganda Kompleks, 5 Benar-Salah (3 pernyataan/butir), dan 3 Pilihan Ganda Analitis (konversi Uraian).',
    active: true,
    questions: PAKET_4_QUESTIONS,
  },
  {
    id: 'pkg-a',
    code: 'PKT-A',
    name: 'Paket Latihan A — Hakikat, Kedudukan & Sifat Peristiwa Sejarah',
    description:
      'Paket ringkas 5 butir HOTS C4–C6 atas Bab 1–3 untuk simulasi cepat.',
    active: false,
    questions: [
      {
        id: 'a-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Pengertian Sejarah Menurut Para Ahli (Bab 1)',
        stimulus:
          'Dalam Muqaddimah, Ibnu Khaldun memandang sejarah sebagai catatan perubahan watak masyarakat beserta sebab-sebabnya, sedangkan R.G. Collingwood menekankan penyelidikan bukti untuk memahami pikiran di balik tindakan manusia.',
        question:
          'Berdasarkan perbandingan rumusan para ahli tersebut, titik temu paling mendasar yang membedakan sejarah ilmiah dari sekadar cerita masa lalu adalah...',
        options: [
          'Kajian sistematis terhadap tindakan manusia pada masa lampau yang bertumpu pada bukti yang dapat diperiksa kembali',
          'Pengumpulan kisah tokoh-tokoh istana yang diwariskan melalui tradisi lisan tanpa perlu verifikasi sumber',
          'Pencatatan peristiwa yang sedang berlangsung hari ini sebelum mengalami proses perubahan sosial',
          'Penyusunan mitos dan legenda daerah agar memiliki daya tarik seni yang tinggi bagi pembaca modern',
          'Pengabaian unsur sebab-akibat demi menjaga kemurnian cerita tunggal yang disusun penguasa',
        ],
        correctIndices: [0],
        explanation:
          'Para ahli sepakat objek sejarah adalah manusia dan masa lampau, dan semakin ilmiah suatu rumusan semakin kuat penekanannya pada metode, bukti yang dapat diperiksa, dan sikap kritis.',
      },
      {
        id: 'a-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Empat Kedudukan Sejarah (Bab 2)',
        stimulus:
          'Sumpah Pemuda 28 Oktober 1928 merupakan kejadian nyata yang telah selesai, sementara berbagai buku dan film dokumenter tentang peristiwa tersebut menampilkan sudut pandang serta gaya penuturan yang beragam.',
        question:
          'Evaluasilah dua pernyataan yang tepat dalam membedakan kedudukan sejarah sebagai peristiwa, kisah, ilmu, dan seni!',
        options: [
          'Sumpah Pemuda sebagai peristiwa bersifat objektif (einmalig) dan tidak dapat diulang, sedangkan penuturannya sebagai kisah bersifat subjektif',
          'Sejarah sebagai seni menuntut empati historis dan gaya bahasa menarik tanpa boleh mengorbankan fakta yang sudah teruji',
          'Ketika suatu peristiwa dituturkan kembali dalam buku pelajaran, yang diperoleh pembaca adalah peristiwa aslinya secara utuh',
          'Kedudukan sejarah sebagai ilmu membebaskan penulis dari kewajiban mengutip sumber yang dapat diuji ulang',
          'Imajinasi dalam sejarah sebagai seni berfungsi untuk mengarang bagian peristiwa yang tidak memiliki bukti sumber',
        ],
        correctIndices: [0, 1],
        explanation:
          'Peristiwa bersifat objektif (history as past actuality), kisah bersifat subjektif karena sudut pandang pencerita, ilmu menguji dengan metode/bukti, dan seni menyajikan kisah menarik dengan empati historis tanpa mengorbankan fakta.',
      },
      {
        id: 'a-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Sifat Unik (Einmalig) & Reka Ulang (Bab 3)',
        stimulus:
          'Setiap tanggal 17 Agustus, masyarakat menggelar upacara bendera dan drama kolosal pembacaan teks Proklamasi Kemerdekaan Indonesia untuk memperingati peristiwa tahun 1945.',
        question:
          'Pernyataan: Pelaksanaan upacara peringatan dan drama kolosal Proklamasi membuktikan bahwa peristiwa sejarah dapat terulang kembali secara persis sama sehingga mematahkan sifat einmalig.',
        options: ['Benar', 'Salah'],
        correctIndices: [1],
        explanation:
          'Pernyataan SALAH. Upacara peringatan atau reka ulang hanyalah peringatan; peristiwa aslinya pada 17 Agustus 1945 tetap terjadi satu kali (einmalig) dan tidak pernah terulang dengan pelaku, waktu, dan suasana yang persis sama.',
      },
      {
        id: 'a-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Mengendalikan Subjektivitas Sejarawan (Bab 3)',
        stimulus:
          'Dua penulis menyusun kisah mengenai konflik agraria di suatu wilayah pada masa kolonial: Penulis X hanya memakai arsip laporan pejabat kolonial, sementara Penulis Y memadukan arsip kolonial, surat kabar lokal, dan wawancara keturunan saksi.',
        question:
          'Langkah metodologis terbaik untuk mengendalikan subjektivitas agar rekonstruksi kisah sejarah mendekati objektivitas adalah...',
        options: [
          'Menggunakan sumber yang beragam dan berimbang, membedakan fakta dari pendapat, serta menyatakan dasar penafsiran secara terbuka',
          'Memilih satu sumber yang paling sesuai dengan kepentingan politik penulis agar alur kisah terasa konsisten',
          'Menghapus seluruh perbedaan sudut pandang tokoh dan menggantinya dengan kesimpulan tunggal tanpa catatan kaki',
          'Mengutamakan sumber yang berasal dari satu pihak saja agar proses kritik internal tidak berlarut-larut',
          'Menolak koreksi dari penelitian selanjutnya demi menjaga kewibawaan karya sejarah pertama',
        ],
        correctIndices: [0],
        explanation:
          'Objektivitas penuh sulit dicapai, tetapi subjektivitas dapat dikendalikan melalui keberagaman sumber berimbang, kritik eksternal/internal, pemisahan fakta dan opini, keterbukaan dasar penafsiran, serta kesediaan dikoreksi.',
      },
      {
        id: 'a-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Syarat Peristiwa Sejarah (Bab 3)',
        stimulus:
          'Dalam kehidupan bermasyarakat terjadi ribuan kejadian setiap hari, mulai dari hajatan keluarga di sebuah kampung hingga Konferensi Asia-Afrika (1955) di Bandung.',
        question:
          'Tentukan dua alasan utama mengapa Konferensi Asia-Afrika 1955 memenuhi syarat sebagai peristiwa sejarah penting dibandingkan hajatan di sebuah kampung!',
        options: [
          'Berdampak luas bagi kehidupan masyarakat dan bangsa serta turut menentukan arah perjalanan sejarah berikutnya',
          'Memiliki hubungan sebab-akibat dengan peristiwa lain dan dapat dibuktikan melalui jejak serta sumber masa lampau',
          'Dapat diulang kembali setiap tahun dengan susunan tokoh dan hasil diplomasi yang identik',
          'Hanya memengaruhi lingkup keluarga kecil tanpa meninggalkan jejak arsip tertulis',
          'Tidak memerlukan bukti sumber karena sudah dikenal dalam cerita rakyat lisan',
        ],
        correctIndices: [0, 1],
        explanation:
          'Syarat peristiwa sejarah meliputi: unik/nyata, berdampak luas bagi orang banyak/bangsa, memiliki hubungan sebab-akibat yang menentukan arah berikutnya, dapat dibuktikan dengan sumber, serta layak diwariskan.',
      },
    ],
  },
  {
    id: 'pkg-b',
    code: 'PKT-B',
    name: 'Paket Latihan B — Diakronis, Sinkronis, Multidimensional & Kegunaan',
    description:
      'Paket ringkas 5 butir HOTS C4–C6 atas Bab 4–7 untuk simulasi cepat.',
    active: false,
    questions: [
      {
        id: 'b-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Perubahan dan Keberlanjutan Bersamaan (Bab 4)',
        stimulus:
          'Setelah Indonesia merdeka dan mengalami modernisasi transportasi dari pedati menjadi kereta cepat, tradisi selamatan desa, nilai gotong royong, dan bahasa daerah masih tetap hidup di tengah masyarakat.',
        question:
          'Kesimpulan analitis yang paling tepat berdasarkan fenomena sosial tersebut adalah...',
        options: [
          'Perubahan dan keberlanjutan selalu hadir bersamaan: teknologi dan tata kelola berubah menunjukkan dinamika, sedangkan nilai budaya menjaga identitas',
          'Modernisasi teknologi secara otomatis menghapus seluruh unsur tradisi lokal dalam satu generasi',
          'Keberlanjutan hanya terjadi pada masyarakat yang menolak sistem pemerintahan republik',
          'Masyarakat tradisional tidak pernah mengalami perubahan evolusi maupun revolusi sosial',
          'Perubahan selalu bermakna kemunduran apabila masih menyisakan tradisi gotong royong',
        ],
        correctIndices: [0],
        explanation:
          'Tidak ada masyarakat yang berubah sepenuhnya atau sama sekali tidak berubah. Perubahan menunjukkan dinamika masyarakat, sedangkan keberlanjutan menunjukkan identitas dan akar budaya yang tumbuh dari masa lampau.',
      },
      {
        id: 'b-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Perbandingan Berpikir Diakronis dan Sinkronis (Bab 5)',
        stimulus:
          'Seorang peneliti A menelusuri perkembangan sistem pendidikan di Indonesia sejak masa kolonial hingga abad ke-21, sedangkan peneliti B mengkaji keterkaitan pertanian, perdagangan, pendidikan, dan kesenian masyarakat Jawa pada awal abad ke-20.',
        question:
          'Pilih dua pernyataan tepat mengenai perbedaan dan keterkaitan cara berpikir peneliti A dan peneliti B!',
        options: [
          'Peneliti A menerapkan berpikir diakronis yang memanjang dalam waktu untuk melihat alur perkembangan',
          'Peneliti B menerapkan berpikir sinkronis yang melebar dalam ruang untuk memperoleh gambaran utuh pada satu masa',
          'Peneliti A mengabaikan kronologi waktu karena hanya fokus pada struktur sosial sesaat',
          'Peneliti B menelusuri perubahan kurikulum pendidikan selama ratusan tahun lintas periode',
          'Kedua pendekatan tersebut saling bertentangan sehingga tidak pernah dapat dipadukan dalam satu penelitian',
        ],
        correctIndices: [0, 1],
        explanation:
          'Diakronis (dia + chronos) memanjang dalam waktu dan fokus pada proses perkembangan; sinkronis (syn + chronos) melebar dalam ruang pada satu masa untuk melihat keterkaitan banyak aspek. Keduanya justru saling melengkapi.',
      },
      {
        id: 'b-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Kronologi, Kausalitas & Kronik (Bab 4–5)',
        stimulus:
          'Sebuah naskah catatan harian kerajaan mencatat kejadian alam dan pergantian pejabat secara berurutan per tahun tanpa menguraikan hubungan sebab-akibat di antara peristiwa tersebut.',
        question:
          'Pernyataan: Catatan peristiwa berurutan waktu yang belum memuat analisis mendalam tentang hubungan sebab-akibat disebut kronik, sedangkan penyusunan urutan waktu untuk memastikan sebab mendahului akibat disebut kronologi.',
        options: ['Benar', 'Salah'],
        correctIndices: [0],
        explanation:
          'Pernyataan BENAR. Kronik adalah catatan peristiwa berurutan menurut waktu tanpa analisis sebab-akibat mendalam, sedangkan kronologi adalah penyusunan urutan waktu yang menjadi tulang punggung analisis kausalitas.',
      },
      {
        id: 'b-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Pendekatan Multidimensional (Bab 6)',
        stimulus:
          'Dalam karyanya Pemberontakan Petani Banten 1888, Sartono Kartodirdjo tidak hanya melihat aksi perlawanan sebagai peristiwa politik semata, melainkan menelaah tekanan ekonomi, struktur sosial desa, kepemimpinan keagamaan, dan keresahan budaya rakyat kecil.',
        question:
          'Inovasi historiografis paling penting yang dihadirkan oleh pendekatan multidimensional tersebut adalah...',
        options: [
          'Meminjam konsep ilmu sosial untuk menjelaskan peristiwa secara analitis dari berbagai dimensi serta menempatkan rakyat kecil sebagai pelaku sejarah',
          'Mengubah seluruh kajian sejarah menjadi ilmu sosiologi murni yang tidak lagi memperhatikan urutan kronologi waktu',
          'Memfokuskan penulisan sejarah secara eksklusif pada biografi gubernur jenderal dan raja-raja besar',
          'Menghapus penggunaan teori ilmu sosial agar narasi sejarah hanya berbentuk deskripsi kronologis sederhana',
          'Membatasi faktor penyebab peristiwa sejarah hanya pada satu pemicu jangka pendek',
        ],
        correctIndices: [0],
        explanation:
          'Pendekatan multidimensional memadukan konsep ilmu-ilmu sosial (sosiologi, antropologi, ekonomi, politik, geografi) dengan dimensi waktu sejarah untuk menjelaskan peristiwa secara analitis dan menggeser fokus ke masyarakat luas.',
      },
      {
        id: 'b-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Kegunaan Sejarah vs Metode Penelitian (Bab 7)',
        stimulus:
          'Kuntowijoyo membagi kegunaan sejarah menjadi kegunaan intrinsik dan ekstrinsik, sementara secara umum sejarah memiliki kegunaan edukatif, inspiratif, instruktif, dan rekreatif.',
        question:
          'Manakah dua pernyataan yang tepat mengenai kegunaan sejarah dan batasannya dengan metode sejarah?',
        options: [
          'Menggunakan pelajaran tata kelola wilayah masa lalu untuk mitigasi bencana masa kini termasuk kegunaan instruktif (ekstrinsik)',
          'Tahapan mencari jejak arsip dan menguji keaslian dokumen termasuk metode penelitian sejarah, bukan kegunaan sejarah',
          'Kegunaan rekreatif berarti membiarkan penulis mengarang cerita fiksi tanpa dasar fakta sejarah',
          'Menurut C.P. Hill, mempelajari sejarah bertujuan melarang masyarakat membandingkan masa kini dengan masa lampau',
          'Heuristik dan verifikasi merupakan dua contoh utama dari kegunaan intrinsik sejarah menurut Kuntowijoyo',
        ],
        correctIndices: [0, 1],
        explanation:
          'Kegunaan instruktif memberi petunjuk praktis bagi kebijakan/mitigasi, sedangkan mencari sumber (heuristik) dan kritik sumber adalah metode penelitian sejarah, bukan kegunaan sejarah.',
      },
    ],
  },
  {
    id: 'pkg-c',
    code: 'PKT-C',
    name: 'Paket Latihan C — Sumber, Metode Penelitian & Historiografi Indonesia',
    description:
      'Paket ringkas 5 butir HOTS C4–C6 atas Bab 8–10 untuk simulasi cepat.',
    active: false,
    questions: [
      {
        id: 'c-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Kritik Eksternal vs Kritik Internal (Bab 9)',
        stimulus:
          'Seorang sejarawan meneliti sepucuk surat bertanggal 1946. Ia menemukan jenis huruf mesin ketik dan istilah ejaan baru yang baru resmi dipakai pada 1972, serta meragukan kejujuran isi surat karena penulisnya tidak berada di lokasi kejadian.',
        question:
          'Klasifikasi yang tepat atas dua jenis pengujian yang dilakukan sejarawan terhadap surat tersebut adalah...',
        options: [
          'Pemeriksaan bahan fisik, jenis huruf, dan ejaan sezaman adalah kritik eksternal; pengujian kedekatan penulis dan kejujuran isi adalah kritik internal',
          'Pemeriksaan ejaan dan kertas adalah kritik internal; pengujian kedekatan penulis adalah kritik eksternal',
          'Kedua pemeriksaan tersebut merupakan tahap heuristik karena bertujuan mengumpulkan arsip di museum',
          'Pengujian keaslian fisik surat merupakan tahap historiografi yang hanya dilakukan setelah buku dicetak',
          'Menilai ketidaksesuaian tahun ejaan termasuk tahap sintesis dalam interpretasi sejarah',
        ],
        correctIndices: [0],
        explanation:
          'Kritik eksternal menguji autentisitas/keaslian fisik dan asal-usul dokumen (kertas, tinta, ejaan sezaman), sedangkan kritik internal menguji kredibilitas/kelayakan dipercaya isi sumber.',
      },
      {
        id: 'c-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Sumber Primer dan Sumber Sekunder (Bab 8)',
        stimulus:
          'Dalam menyusun penelitian tentang peristiwa Bandung Lautan Api 1946, seorang mahasiswa mengumpulkan foto dokumenter tahun 1946, hasil wawancara dengan pelaku langsung, buku teks sejarah terbitan 2020, serta artikel jurnal penelitian tahun 2022.',
        question:
          'Pilih dua pernyataan yang benar mengenai kedudukan sumber-sumber sejarah tersebut!',
        options: [
          'Foto tahun 1946 dan wawancara langsung dengan pelaku tergolong sumber primer karena sezaman atau berasal dari saksi/pelaku langsung',
          'Buku teks 2020 dan artikel jurnal 2022 termasuk sumber sekunder yang berguna sebagai pembanding dan penunjuk arah ke sumber primer',
          'Sumber primer selalu bebas dari bias sehingga tidak perlu lagi diuji melalui kritik internal',
          'Suatu sumber sejarah tidak pernah bisa berubah status antara primer dan sekunder meski topik penelitiannya berbeda',
          'Wawancara dengan pelaku langsung digolongkan sumber sekunder karena berbentuk lisan, bukan tulisan',
        ],
        correctIndices: [0, 1],
        explanation:
          'Sumber primer dihasilkan oleh pelaku/saksi mata langsung atau dibuat sezaman (termasuk wawancara pelaku langsung & foto saat kejadian). Namun sumber primer pun tetap wajib diuji kritik sumber karena bisa memuat bias.',
      },
      {
        id: 'c-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Tahap Interpretasi: Analisis dan Sintesis (Bab 9)',
        stimulus:
          'Setelah fakta-fakta sejarah lulus kritik eksternal dan internal, sejarawan menguraikan makna setiap sumber lalu merangkai fakta-fakta yang terpisah menjadi satu kesatuan cerita yang bermakna.',
        question:
          'Pernyataan: Dalam tahap interpretasi, kegiatan menguraikan sumber untuk menafsirkan maknanya disebut analisis, sedangkan menyatukan fakta-fakta terpisah menjadi rangkaian peristiwa yang utuh disebut sintesis.',
        options: ['Benar', 'Salah'],
        correctIndices: [0],
        explanation:
          'Pernyataan BENAR. Interpretasi terdiri dari dua kegiatan inti: analisis (menguraikan dan menafsirkan makna sumber) serta sintesis (menyatukan fakta-fakta terpisah menjadi rangkaian bermakna).',
      },
      {
        id: 'c-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Perbandingan Corak Historiografi Indonesia (Bab 10)',
        stimulus:
          'Naskah A menggambarkan raja memiliki kesaktian gaib demi menjaga kesetiaan rakyat; Naskah B menyebut pejuang lokal sebagai pengacau keamanan pemerintah Hindia Belanda; Naskah C mengkaji gerakan rakyat dengan pendekatan multidimensional Indonesiasentris.',
        question:
          'Berdasarkan ciri isi, sudut pandang, dan tujuannya, klasifikasi berurutan untuk Naskah A, B, dan C adalah...',
        options: [
          'Naskah A = Historiografi Tradisional, Naskah B = Historiografi Kolonial, Naskah C = Historiografi Modern',
          'Naskah A = Historiografi Nasional, Naskah B = Historiografi Tradisional, Naskah C = Historiografi Kolonial',
          'Naskah A = Historiografi Modern, Naskah B = Historiografi Nasional, Naskah C = Historiografi Tradisional',
          'Naskah A = Historiografi Kolonial, Naskah B = Historiografi Modern, Naskah C = Historiografi Nasional',
          'Naskah A = Historiografi Tradisional, Naskah B = Historiografi Nasional, Naskah C = Historiografi Kolonial',
        ],
        correctIndices: [0],
        explanation:
          'Historiografi tradisional berciri istana-sentris dan mitos untuk legitimasi raja; kolonial bersifat Eurosentris dan mendiskreditkan pejuang lokal; modern bersifat Indonesiasentris, kritis, dan multidimensional.',
      },
      {
        id: 'c-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Evaluasi Historiografi Nasional vs Modern (Bab 10)',
        stimulus:
          'Historiografi nasional lahir sebagai tanggapan terhadap historiografi kolonial, lalu disempurnakan oleh lahirnya historiografi modern sejak pertengahan abad ke-20.',
        question:
          'Tentukan dua perbedaan utama antara historiografi nasional dan historiografi modern di Indonesia!',
        options: [
          'Historiografi nasional cenderung heroik dan tokoh-sentris untuk membangkitkan semangat kebangsaan, sedangkan historiografi modern bersikap kritis-analitis',
          'Historiografi modern memadukan teori ilmu sosial secara multidimensional dan mengangkat peran petani serta buruh, tidak hanya tokoh besar',
          'Historiografi nasional menggunakan sudut pandang Belandasentris demi membenarkan kebijakan kolonial',
          'Historiografi modern menolak kritik sumber karena mengutamakan unsur supranatural dan silsilah dinasti',
          'Historiografi nasional dan kolonial sama-sama memandang tokoh perlawanan lokal sebagai pemberontak',
        ],
        correctIndices: [0, 1],
        explanation:
          'Historiografi nasional berfokus membangkitkan nasionalisme sehingga cenderung heroik/tokoh-sentris, sedangkan historiografi modern tetap Indonesiasentris tetapi lebih kritis, multidimensional, dan melibatkan peran masyarakat luas.',
      },
    ],
  },
];

export const SEED_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-sejarah-x-sem1',
    title: 'Materi Sejarah Kelas X Semester 1 (Bab 1–11 Lengkap)',
    category: 'Materi',
    description:
      'Modul PDF resmi lengkap 14 halaman mencakup Pengertian & Kedudukan Sejarah, Sifat Peristiwa, Perubahan-Keberlanjutan, Diakronis-Sinkronis, Multidimensional, Kegunaan, Sumber, Metode Penelitian, hingga Historiografi Indonesia beserta pemetaan kisi-kisi Paket 2, 3, dan 4.',
    documentType: 'pdf',
    documentUrl: '/assets/aistudio/Materi_Sejarah_Kelas_X_Semester_1_4d97ce07.pdf',
    chapters: [
      {
        id: 'bab-1',
        title: 'Bab 1. Pengertian Sejarah (Etimologi, Terminologi & Para Ahli)',
        summary:
          'Sejarah adalah ilmu yang mengkaji peristiwa masa lampau manusia secara sistematis dan kritis berdasarkan bukti yang dapat diperiksa kembali (3 kata kunci: masa lampau, manusia, bukti).',
        keyPoints: [
          'Etimologi: syajaratun (Arab: pohon/silsilah), historia (Yunani: penyelidikan/penelitian oleh Herodotus), history (Inggris), Geschichte/geschehen (Jerman), geschiedenis (Belanda).',
          'Terminologi: mencakup (1) peristiwa nyata masa lampau manusia, (2) penelitian dengan metode/sumber tertentu, dan (3) kisah hasil penelitian.',
          'Para Ahli: Ibnu Khaldun (Muqaddimah: perubahan watak masyarakat & sebabnya), R.G. Collingwood (bukti & pikiran di balik tindakan), Kuntowijoyo (rekonstruksi empiris & unik), Nugroho Notosusanto (masyarakat luas, bukan hanya tokoh besar), Roeslan Abdulgani (penilaian kritis untuk keputusan masa kini & masa depan).',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #1, PGK #1, dan PG Analitis #1 (Paket 2 & 4).',
        ],
      },
      {
        id: 'bab-2',
        title: 'Bab 2. Kedudukan Sejarah (Peristiwa, Kisah, Ilmu & Seni)',
        summary:
          'Sejarah dipahami dalam empat kedudukan yang saling berhubungan: peristiwa adalah kejadiannya, kisah adalah penuturannya, ilmu adalah cara mengujinya, dan seni adalah cara menyajikannya.',
        keyPoints: [
          'Sebagai Peristiwa (objektif / history as past actuality): nyata, sudah selesai, tidak dapat diulang (contoh: Sumpah Pemuda 28 Oktober 1928).',
          'Sebagai Kisah (subjektif): penuturan lisan/tulisan yang dipengaruhi cara pandang pencerita.',
          'Sebagai Ilmu: memenuhi ciri empiris, objek manusia-ruang-waktu, metode (heuristik, kritik, interpretasi, historiografi), teori ilmu sosial, generalisasi hati-hati, dan dapat diuji ulang.',
          'Sebagai Seni: membutuhkan imajinasi, intuisi, gaya bahasa, dan empati historis tanpa mengorbankan fakta.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #1, #3, #4 dan PGK #1 (Paket 2, 3, & 4).',
        ],
      },
      {
        id: 'bab-3',
        title: 'Bab 3. Sifat, Syarat Peristiwa Sejarah & Objektivitas',
        summary:
          'Tidak semua kejadian harian menjadi peristiwa sejarah. Kejadian sejarah bersifat unik (einmalig), empiris, berdimensi waktu, memiliki hubungan sebab-akibat, dan berpusat pada manusia.',
        keyPoints: [
          'Sifat unik (einmalig): terjadi sekali saja; upacara peringatan atau reka ulang bukan pengulangan peristiwa aslinya.',
          'Syarat peristiwa sejarah: nyata/unik, berdampak luas (contoh: Proklamasi 1945, Sumpah Pemuda 1928, KAA 1955), memiliki sebab-akibat, dapat dibuktikan sumber, layak diwariskan.',
          'Pengendalian subjektivitas: memakai sumber beragam berimbang, kritik eksternal & internal, memisahkan fakta dan pendapat, membuka dasar penafsiran, serta menerima koreksi.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #2, #4, #5, #27, BS #2, BS #3, dan PG Analitis #3 (Paket 2 & 4).',
        ],
      },
      {
        id: 'bab-4',
        title: 'Bab 4. Perubahan, Keberlanjutan & Kausalitas',
        summary:
          'Dalam satu masa selalu ada unsur yang berubah (dinamika masyarakat) dan unsur yang bertahan (identitas dan akar budaya), yang terhubung dalam rantai sebab-akibat (kausalitas).',
        keyPoints: [
          'Perubahan (change): cepat (revolusi) atau lambat (evolusi), dapat berupa kemajuan maupun kemunduran (contoh: transportasi pedati ke pesawat).',
          'Keberlanjutan (continuity): tradisi, bahasa daerah, dan gotong royong yang tetap bertahan di tengah modernisasi.',
          'Kausalitas: sebab jangka panjang (latar belakang) dan jangka pendek (pemicu); satu peristiwa bersifat multikausal dan membentuk rantai sebab-akibat.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #6, #7, BS #2, dan PG Analitis #1 (Paket 3).',
        ],
      },
      {
        id: 'bab-5',
        title: 'Bab 5. Berpikir Diakronis, Sinkronis, Kronologi & Periodisasi',
        summary:
          'Sejarawan memadukan cara pandang diakronis (memanjang dalam waktu) dan sinkronis (melebar dalam ruang pada satu kurun waktu), lalu menyusunnya secara kronologis dan membagi ke dalam periode.',
        keyPoints: [
          'Diakronis (dia + chronos): fokus pada urutan waktu, proses, perkembangan dari masa ke masa.',
          'Sinkronis (syn + chronos): fokus pada struktur dan keterkaitan aspek sosial, ekonomi, politik, budaya pada satu periode tertentu.',
          'Kronologi vs Kronik: kronologi adalah urutan waktu (tulang punggung kausalitas), sedangkan kronik adalah catatan berurutan waktu tanpa analisis sebab-akibat mendalam.',
          'Periodisasi: pembagian babak sejarah (Soekanto menekankan aspek politik; Sartono Kartodirdjo menekankan ekonomi & pengaruh luar; di sekolah umum dipakai masa praaksara, Hindu-Buddha, Islam, kolonial, kemerdekaan).',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #7–#12, #14, serta PGK #2 & #3.',
        ],
      },
      {
        id: 'bab-6',
        title: 'Bab 6. Sejarah, Ilmu Sosial & Pendekatan Multidimensional',
        summary:
          'Sejarah meminjam konsep sosiologi, antropologi, ekonomi, politik, dan geografi sambil tetap menjaga dimensi waktu dan kronologi sebagai pembeda utama dengan ilmu sosial murni.',
        keyPoints: [
          'Sumbangan ilmu sosial: Sosiologi (kelas/struktur), Antropologi (budaya/simbol), Ekonomi (produksi/kemiskinan), Politik (kekuasaan/negara), Geografi (ruang/iklim).',
          'Pendekatan multidimensional (Sartono Kartodirdjo): mengkaji banyak sisi sekaligus dan menggeser fokus dari tokoh besar ke rakyat kecil.',
          'Contoh klasik: Pemberontakan Petani Banten 1888 yang dianalisis dari aspek sosial, ekonomi, agama, dan politik.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #13, #22/#23, dan PGK #5.',
        ],
      },
      {
        id: 'bab-7',
        title: 'Bab 7. Kegunaan Sejarah',
        summary:
          'Mempelajari sejarah memberi manfaat bagi individu dan pembentukan identitas bangsa, namun harus dibedakan dari tahapan metode penelitian sejarah.',
        keyPoints: [
          'Empat kegunaan utama: Edukatif (pelajaran/kearifan), Inspiratif (semangat/keteladanan), Instruktif (petunjuk praktis kebijakan/mitigasi), dan Rekreatif (hiburan batin).',
          'C.P. Hill: membandingkan masa kini dan masa lampau, memuaskan rasa ingin tahu, menumbuhkan hormat pada warisan leluhur.',
          'Kuntowijoyo: kegunaan intrinsik (sebagai ilmu/profesi) dan ekstrinsik (pendidikan moral, penalaran, kebijakan, ilmu bantu). Tahapan heuristik/kritik termasuk metode, bukan kegunaan.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #11/#12/#15/#16, BS #1, dan PG Analitis #1.',
        ],
      },
      {
        id: 'bab-8',
        title: 'Bab 8. Sumber Sejarah (Bentuk & Kedudukan)',
        summary:
          'Sumber sejarah adalah bukti dan jejak masa lampau yang menentukan kredibilitas kisah sejarah dan memungkinkan penelitian diuji kembali oleh orang lain.',
        keyPoints: [
          'Berdasarkan bentuk: Tertulis (arsip, prasasti, surat kabar), Lisan (wawancara pelaku, tradisi lisan), Benda/Artefak (candi, alat batu), Visual & Audio (foto, film dokumenter, rekaman pidato).',
          'Sumber Primer: dibuat oleh pelaku/saksi mata langsung atau sezaman dengan peristiwa (termasuk wawancara pelaku langsung).',
          'Sumber Sekunder: dibuat oleh orang yang tidak menyaksikan langsung setelah peristiwa berlalu (buku sejarah, ensiklopedia, skripsi). Tetap perlu kritik sumber karena sumber primer pun dapat bias.',
          'Pemetaan Kisi-Kisi (C5): Diuji pada PG #17–#20 di Paket 2, 3, dan 4.',
        ],
      },
      {
        id: 'bab-9',
        title: 'Bab 9. Metode Penelitian Sejarah (4 Tahap Sistematis)',
        summary:
          'Langkah sistematis sejarawan dalam merekonstruksi masa lampau terdiri atas heuristik, kritik sumber (verifikasi), interpretasi, dan historiografi.',
        keyPoints: [
          '1. Heuristik (heuriskein = menemukan): mencari dan mengumpulkan sumber primer serta sekunder di arsip, museum, situs, atau wawancara.',
          '2. Kritik Sumber (Verifikasi): Kritik Eksternal menguji keaslian fisik/autentisitas (kertas, tinta, ejaan sezaman, asal-usul); Kritik Internal menguji kredibilitas/kejujuran isi dengan membandingkan sumber lain.',
          '3. Interpretasi: Analisis (menguraikan makna sumber) dan Sintesis (menyatukan fakta terpisah menjadi rangkaian bermakna).',
          '4. Historiografi: menuliskan hasil penelitian menjadi karya sejarah yang kronologis, logis, dan dapat dipertanggungjawabkan.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #13–#22, #27, PGK #4, BS #1, dan PG Analitis #2.',
        ],
      },
      {
        id: 'bab-10',
        title: 'Bab 10. Historiografi Indonesia (4 Corak Penulisan)',
        summary:
          'Di Indonesia berkembang empat corak penulisan sejarah yang berbeda dalam sudut pandang, sikap terhadap sumber, dan tujuannya.',
        keyPoints: [
          'Tradisional: istana-sentris, mencampur fakta dan mitos/supranatural, bertujuan legitimasi raja (Babad Tanah Jawi, Pararaton, Nagarakretagama).',
          'Kolonial: Eurosentris/Belandasentris, menggambarkan pejuang lokal sebagai pengacau/pemberontak untuk membenarkan penjajahan.',
          'Nasional: sudut pandang bangsa Indonesia, menempatkan pejuang sebagai pahlawan untuk memperkuat identitas nasional, namun cenderung heroik dan tokoh-sentris.',
          'Modern: Indonesiasentris yang kritis dan multidimensional (dipelopori Sartono Kartodirdjo), mengkaji peran rakyat kecil dengan sumber beragam.',
          'Pemetaan Kisi-Kisi (C5–C6): Diuji pada PG #23–#27, PGK #5, BS #4, BS #5, dan PG Analitis #3 (Paket 3).',
        ],
      },
      {
        id: 'bab-11',
        title: 'Bab 11. Istilah Penting & Rangkuman Akhir',
        summary:
          'Rangkuman 10 poin inti Sejarah Kelas X Semester 1 beserta glosarium 18 istilah kunci dan daftar pustaka rujukan akademik.',
        keyPoints: [
          'Pahami perbedaan konsep berpasangan: Diakronis vs Sinkronis, Kronologi vs Kronik, Primer vs Sekunder, Kritik Eksternal vs Internal, Analisis vs Sintesis, Eurosentris vs Indonesiasentris.',
          'Gunakan daftar istilah penting di menu Kartu Ringkasan untuk latihan cepat sebelum ujian.',
          'Pemetaan Kisi-Kisi (C5–C6): Terintegrasi dalam analisis perbandingan konsep pada soal PGK #1–#5 dan BS #1–#5.',
        ],
      },
    ],
    createdAt: '2026-02-01T08:00:00.000Z',
  },
  {
    id: 'mat-kisikisi-x-sem1',
    title: 'Kisi-Kisi Resmi TKA Berbasis Materi Bab 1–11 (Paket 2, 3, & 4)',
    category: 'Kisi-Kisi',
    description:
      'Konversi lengkap Materi Sejarah Kelas X Semester 1 (Bab 1–11) menjadi Kisi-Kisi Indikator Soal HOTS Level C5–C6 untuk Paket 2, Paket 3, dan Paket 4 (masing-masing 40 soal: 27 PG, 5 PGK, 5 BS 3-Pernyataan, dan 3 PG Analitis).',
    documentType: 'html',
    htmlContent: `<h3>Matriks Kisi-Kisi TKA Sejarah Kelas X Semester 1 (Paket 2, 3, &amp; 4)</h3>
<p>Setiap paket soal aktif (<strong>Paket 2</strong>, <strong>Paket 3</strong>, dan <strong>Paket 4</strong>) memuat <strong>40 butir soal HOTS (C5–C6)</strong> yang diturunkan langsung dari <strong>Materi Bab 1–11</strong> dengan komposisi: <strong>27 PG</strong> + <strong>5 PG Kompleks (PGK)</strong> + <strong>5 Benar/Salah 3-Pernyataan (BS)</strong> + <strong>3 PG Analitis</strong>.</p>
<table>
  <thead>
    <tr>
      <th>Bab Materi</th>
      <th>Topik &amp; Fokus Materi</th>
      <th>Indikator Soal HOTS (C5–C6)</th>
      <th>Sebaran Nomor Soal (P2 / P3 / P4)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Bab 1</strong></td>
      <td>Pengertian Sejarah: Etimologi, Terminologi &amp; Para Ahli</td>
      <td>Mengevaluasi dan merumuskan relevansi definisi sejarah (Ibnu Khaldun, R.G. Collingwood, Kuntowijoyo, Nugroho Notosusanto, Roeslan Abdulgani) dalam konteks masa kini.</td>
      <td>PG #1; PGK #1; PG Analitis #1 (P2 &amp; P4) · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 2</strong></td>
      <td>Kedudukan Sejarah: Peristiwa, Kisah, Ilmu &amp; Seni</td>
      <td>Membedakan sejarah sebagai peristiwa objektif dan kisah subjektif, menguji ciri keilmuan sejarah, serta batas empati historis dalam sejarah sebagai seni.</td>
      <td>PG #1, #3, #4; PGK #1 · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 3</strong></td>
      <td>Sifat Unik (Einmalig), Syarat Peristiwa &amp; Objektivitas</td>
      <td>Menilai perbedaan peristiwa asli dengan peringatan/dramatisasi, mengevaluasi syarat peristiwa sejarah berdampak luas, serta mengendalikan subjektivitas.</td>
      <td>PG #2, #4, #5, #27; BS #2, #3; PG Analitis #3 (P2 &amp; P4) · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 4</strong></td>
      <td>Perubahan, Keberlanjutan &amp; Kausalitas Multikausal</td>
      <td>Mengevaluasi hadirnya perubahan (cepat/lambat) dan keberlanjutan nilai secara bersamaan serta menelaah rantai sebab-akibat multikausal.</td>
      <td>PG #6, #7; BS #2; PG Analitis #1 (P3) · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 5</strong></td>
      <td>Diakronis, Sinkronis, Kronologi, Kronik &amp; Periodisasi</td>
      <td>Membandingkan pendekatan diakronik vs sinkronik, membedakan kronologi dengan kronik, serta mengevaluasi dasar penyusunan periodisasi (Soekanto vs Sartono).</td>
      <td>PG #7–#12, #14; PGK #2, #3 · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 6</strong></td>
      <td>Ilmu Sosial &amp; Pendekatan Multidimensional</td>
      <td>Menganalisis sumbangan sosiologi/antropologi/ekonomi dalam sejarah serta mengkritisi pendekatan multidimensional Sartono Kartodirdjo (Kasus Petani Banten 1888).</td>
      <td>PG #13, #22, #23; PGK #5 · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 7</strong></td>
      <td>Kegunaan Sejarah (Edukatif, Inspiratif, Instruktif, Rekreatif)</td>
      <td>Menilai perbedaan kegunaan edukatif, inspiratif, instruktif/kebijakan (C.P. Hill &amp; Roeslan Abdulgani), rekreatif, serta membedakannya dari metode penelitian.</td>
      <td>PG #11, #12, #15, #16; BS #1; PG Analitis #1 · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 8</strong></td>
      <td>Sumber Sejarah: Bentuk &amp; Kedudukan Primer–Sekunder</td>
      <td>Mengevaluasi kedudukan sumber primer (termasuk wawancara pelaku langsung) dan sumber sekunder serta alasan keanekaragaman sumber tetap perlu kritik.</td>
      <td>PG #17–#20 · <em>C5</em></td>
    </tr>
    <tr>
      <td><strong>Bab 9</strong></td>
      <td>Metode Penelitian: Heuristik, Kritik, Interpretasi, Historiografi</td>
      <td>Merancang prosedur kritik eksternal (fisik/ejaan/anakronisme) &amp; kritik internal (kredibilitas isi), membedakan analisis-sintesis, serta tolok ukur historiografi ilmiah.</td>
      <td>PG #13–#22, #27; PGK #4; BS #1; PG Analitis #2 · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 10</strong></td>
      <td>Historiografi Indonesia (Tradisional, Kolonial, Nasional, Modern)</td>
      <td>Mengevaluasi bias istana-sentris/religio-magis, sudut pandang Eurosentris kolonial, sifat heroik nasional, dan perbaikan menuju historiografi modern kritis.</td>
      <td>PG #23–#27; PGK #5; BS #4, #5; PG Analitis #3 (P3) · <em>C5–C6</em></td>
    </tr>
    <tr>
      <td><strong>Bab 11</strong></td>
      <td>Sintesis Konsep Berpasangan &amp; Glosarium Kunci</td>
      <td>Mengintegrasikan konsep berpasangan (diakronis-sinkronis, kronologi-kronik, primer-sekunder, kritik eksternal-internal, Eurosentris-Indonesiasentris) dalam studi kasus kompleks.</td>
      <td>Terintegrasi di PGK #1–#5 &amp; BS #1–#5 · <em>C5–C6</em></td>
    </tr>
  </tbody>
</table>`,
    chapters: [
      {
        id: 'kk-bab-1',
        title: 'Kisi-Kisi Bab 1 · Pengertian Sejarah & Rumusan Para Ahli',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #1, PGK #1, PG Analitis #1 (Paket 2 & 4). Menguji kemampuan mengevaluasi rumusan etimologis, terminologis, dan gagasan para sejarawan.',
        keyPoints: [
          'Indikator C5 (PG #1 & PGK #1): Mengevaluasi ketepatan definisi sejarah menurut Ibnu Khaldun, R.G. Collingwood, Kuntowijoyo, Nugroho Notosusanto, dan Roeslan Abdulgani pada studi kasus kutipan atau penelitian.',
          'Indikator C6 (PG Analitis #1 — Paket 2 & 4): Merumuskan sintesis makna penilaian kritis Roeslan Abdulgani untuk memahami masa kini serta menentukan langkah bijak masa depan.',
          'Konsep Materi Kunci: 3 kata kunci sejarah (masa lampau, manusia, bukti); perbedaan kata kerja Yunani historia vs Arab syajaratun.',
        ],
      },
      {
        id: 'kk-bab-2',
        title: 'Kisi-Kisi Bab 2 · Kedudukan Sejarah (Peristiwa, Kisah, Ilmu & Seni)',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #1, #3, #4, PGK #1 (Paket 2, 3, & 4). Menguji pembedaan dimensi objektif dan subjektif serta syarat keilmuan dan seni dalam sejarah.',
        keyPoints: [
          'Indikator C5 (PG #1–#3): Membedakan sejarah sebagai peristiwa (nyata, selesai, unik) dari sejarah sebagai kisah (hasil penafsiran pencerita) serta menguji sifat empiris sejarah sebagai ilmu.',
          'Indikator C6 (PG #4): Menilai penerapan imajinasi dan empati historis dalam sejarah sebagai seni agar narasi tetap hidup tanpa menyimpang dari fakta sumber.',
          'Konsep Materi Kunci: Empat kedudukan sejarah; batas imajinasi seni sejarah vs karya fiksi murni.',
        ],
      },
      {
        id: 'kk-bab-3',
        title: 'Kisi-Kisi Bab 3 · Sifat Unik (Einmalig), Syarat Peristiwa & Objektivitas',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #2, #4, #5, #27, BS #2, BS #3, PG Analitis #3 (Paket 2 & 4). Menguji evaluasi sifat unik peristiwa dan strategi pengendalian subjektivitas.',
        keyPoints: [
          'Indikator C5 (PG #2, BS #2): Mengevaluasi mengapa upacara peringatan atau reka ulang tidak mengulang peristiwa sejarah (einmalig) meski memakai lokasi dan teks yang sama.',
          'Indikator C5 (PG Analitis #3 — Paket 2 & 4): Menilai kelayakan suatu kejadian menjadi peristiwa sejarah penting (unik, berdampak luas, memiliki kausalitas, dapat dibuktikan, layak diwariskan).',
          'Indikator C6 (PG #4, #5, BS #3): Merancang strategi pengendalian subjektivitas penulis melalui keberagaman sumber berimbang, kritik sumber, pemisahan fakta-opini, dan keterbukaan koreksi.',
        ],
      },
      {
        id: 'kk-bab-4',
        title: 'Kisi-Kisi Bab 4 · Perubahan, Keberlanjutan & Kausalitas',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #6, #7, BS #2, PG Analitis #1 (Paket 3). Menguji analisis perubahan cepat/lambat, unsur budaya bertahan, dan kausalitas multikausal.',
        keyPoints: [
          'Indikator C6 (PG #6 & PG Analitis #1 — Paket 3): Menganalisis hadirnya perubahan teknologi/sosial (cepat atau lambat) secara bersamaan dengan keberlanjutan nilai tradisi masyarakat.',
          'Indikator C5 (PG #7 & BS #2): Mengidentifikasi unsur keberlanjutan di tengah modernisasi dan membuktikan sifat multikausal (latar belakang jangka panjang vs pemicu jangka pendek).',
          'Konsep Materi Kunci: Revolusi vs evolusi; continuity; kausalitas sebagai rantai sebab-akibat.',
        ],
      },
      {
        id: 'kk-bab-5',
        title: 'Kisi-Kisi Bab 5 · Diakronis, Sinkronis, Kronologi & Periodisasi',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #7–#12, #14, PGK #2, PGK #3 (Paket 2, 3, & 4). Menguji ketepatan memilih cara berpikir sejarah dan menyusun struktur waktu.',
        keyPoints: [
          'Indikator C5 (PG #8–#12 & PGK #2): Membandingkan desain kajian diakronik (memanjang dalam waktu) dengan sinkronis (melebar dalam ruang pada satu periode) pada topik sejarah Indonesia.',
          'Indikator C6 (PG #14 / #9–#10): Mengevaluasi perbedaan kronologi (urutan waktu berdasar kausalitas) dengan kronik (catatan urutan waktu tanpa analisis sebab-akibat mendalam).',
          'Indikator C5 (PGK #3): Menilai dasar penyusunan periodisasi sejarah (kriteria politik Soekanto vs ekonomi-pengaruh luar Sartono Kartodirdjo).',
        ],
      },
      {
        id: 'kk-bab-6',
        title: 'Kisi-Kisi Bab 6 · Sejarah, Ilmu Sosial & Pendekatan Multidimensional',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #13, #22/#23, PGK #5 (Paket 2, 3, & 4). Menguji penerapan konsep ilmu bantu sosial dan pendekatan multidimensional.',
        keyPoints: [
          'Indikator C5 (PG #13): Menentukan sumbangan spesifik sosiologi, antropologi, ekonomi, politik, dan geografi dalam menjelaskan peristiwa sejarah tanpa menghilangkan dimensi waktunya.',
          'Indikator C6 (PG #22 / #23 & PGK #5): Mengevaluasi dampak pendekatan multidimensional Sartono Kartodirdjo (seperti Pemberontakan Petani Banten 1888) dalam mengungkap peran rakyat kecil.',
          'Konsep Materi Kunci: Perbedaan sejarah dengan ilmu sosial murni terletak pada komitmen terhadap dimensi waktu dan kronologi.',
        ],
      },
      {
        id: 'kk-bab-7',
        title: 'Kisi-Kisi Bab 7 · Kegunaan Sejarah (Edukatif, Inspiratif, Instruktif, Rekreatif)',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #11–#16, BS #1, PG Analitis #1 (Paket 3 & 4). Menguji pembedaan fungsi sejarah dan pemilahannya dari metode penelitian.',
        keyPoints: [
          'Indikator C5 (PG #11, #12, #15, #16): Mengklasifikasikan kasus belajar sejarah ke dalam fungsi edukatif, inspiratif, instruktif/kebijakan praktis, atau rekreatif secara tepat.',
          'Indikator C5 (BS #1): Mengevaluasi pernyataan benar/salah yang membedakan kegunaan sejarah (C.P. Hill & Kuntowijoyo) dari prosedur metode penelitian (heuristik & kritik).',
          'Konsep Materi Kunci: Kegunaan intrinsik vs ekstrinsik; belajar dari kesalahan masa lalu untuk mitigasi dan kebijakan masa kini.',
        ],
      },
      {
        id: 'kk-bab-8',
        title: 'Kisi-Kisi Bab 8 · Sumber Sejarah (Bentuk & Kedudukan Primer–Sekunder)',
        summary:
          'Level C5 | Sebaran Soal: PG #17–#20 (Paket 2, 3, & 4). Menguji ketepatan mengidentifikasi jenis sumber dan mengevaluasi kredibilitas sumber primer vs sekunder.',
        keyPoints: [
          'Indikator C5 (PG #17–#19): Menilai status sumber primer (arsip sezaman, foto peristiwa, kesaksian pelaku langsung) dibanding sumber sekunder (buku sejarah, ensiklopedia, kajian peneliti belakangan).',
          'Indikator C5 (PG #20 / #19): Mengevaluasi mengapa sumber primer maupun keberagaman sumber lisan-tertulis-benda tetap wajib diverifikasi untuk meminimalkan bias.',
          'Konsep Materi Kunci: 4 bentuk sumber (tertulis, lisan, benda/artefak, visual-audio); kelebihan dan keterbatasan tradisi lisan.',
        ],
      },
      {
        id: 'kk-bab-9',
        title: 'Kisi-Kisi Bab 9 · Metode Penelitian Sejarah (4 Tahap Sistematis)',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #13–#22, #27, PGK #4, BS #1, PG Analitis #2 (Paket 2, 3, & 4). Menguji pemecahan kasus verifikasi dokumen dan sintesis fakta.',
        keyPoints: [
          'Indikator C5 (PG #17, #18 & PGK #4): Mengidentifikasi langkah heuristik serta membedakan kritik eksternal (keaslian kertas, tinta, cap, ejaan) dan kritik internal (kejujuran, kedekatan saksi, pembandingan isi).',
          'Indikator C5–C6 (PG #20–#22, #27): Membedakan proses analisis dan sintesis pada tahap interpretasi serta merumuskan tolok ukur mutu historiografi ilmiah.',
          'Indikator C6 (PG Analitis #2 — Paket 2, 3, & 4): Merancang prosedur lengkap kritik eksternal dan internal terhadap foto atau surat berindikasi anakronisme sebelum dijadikan fakta sejarah.',
        ],
      },
      {
        id: 'kk-bab-10',
        title: 'Kisi-Kisi Bab 10 · Historiografi Indonesia (4 Corak Penulisan)',
        summary:
          'Level C5–C6 | Sebaran Soal: PG #23–#27, PGK #5, BS #4, BS #5, PG Analitis #3 (Paket 3). Menguji kritik ideologi dan metodologi penulisan sejarah di Indonesia.',
        keyPoints: [
          'Indikator C5 (PG #23–#27, BS #4, BS #5): Mengidentifikasi fungsi religio-magis/legitimasi historiografi tradisional, bias Eurosentris historiografi kolonial, dan sifat heroik historiografi nasional.',
          'Indikator C5–C6 (PGK #5 & PG #26): Mengevaluasi ciri historiografi Indonesia modern yang Indonesiasentris, kritis, multidimensional, dan mengangkat peran masyarakat luas.',
          'Indikator C5–C6 (PG Analitis #3 — Paket 3): Mengkritisi bias naskah kolonial/nasional dan merumuskan langkah perbaikan menuju historiografi modern yang berimbang.',
        ],
      },
      {
        id: 'kk-bab-11',
        title: 'Kisi-Kisi Bab 11 · Rangkuman Konsep Berpasangan & Evaluasi Akhir',
        summary:
          'Level C5–C6 | Terintegrasi pada PGK #1–#5 & BS #1–#5 di Paket 2, 3, dan 4. Menguji ketajaman membedakan istilah kunci yang sering tertukar.',
        keyPoints: [
          'Indikator C5–C6 (Lintas Soal PGK & BS): Menguji konsistensi penalaran antara Diakronis vs Sinkronis, Kronologi vs Kronik, Sumber Primer vs Sekunder, Kritik Eksternal vs Internal, Analisis vs Sintesis, dan Eurosentris vs Indonesiasentris.',
          'Strategi Pengerjaan: Pada soal Benar/Salah 3 pernyataan, siswa wajib memeriksa ketepatan tiap pernyataan satu per satu terhadap konsep materi Bab 1–11.',
          'Rujukan Utama: Gunakan dokumen PDF Materi Sejarah Kelas X Semester 1 (14 halaman) dan Kartu Ringkasan Konsep sebelum memasuki arena permainan.',
        ],
      },
    ],
    createdAt: '2026-02-01T08:05:00.000Z',
  },
  {
    id: 'mat-panduan-verifikasi',
    title: 'Pendalaman Kisi-Kisi Bab 9 & 10: Kritik Sumber & Historiografi',
    category: 'Materi',
    description:
      'Ringkasan taktis Bab 9 & Bab 10 sebagai bekal menaklukkan soal PG Analitis dan Benar/Salah pada Paket 2, Paket 3, dan Paket 4.',
    documentType: 'html',
    htmlContent: `<h3>Panduan Kritik Sumber &amp; Historiografi Indonesia (Paket 2, 3, &amp; 4)</h3>
<p>Salah satu bagian penentu nilai tertinggi pada TKA Sejarah adalah studi kasus verifikasi arsip (PG Analitis #2) serta evaluasi sudut pandang historiografi (PG #23–#27, BS #4–#5, dan PG Analitis #3).</p>
<ul>
  <li><strong>Kritik Eksternal:</strong> Periksa bahan fisik (kertas, tinta, cap, jenis kamera/kertas foto), bandingkan ejaan dan istilah sezaman untuk mendeteksi anakronisme, lalu telusuri asal-usul dokumen.</li>
  <li><strong>Kritik Internal:</strong> Uji kedekatan penulis/fotografer dengan peristiwa, kemampuan serta kejujuran saksi, lalu bandingkan dengan arsip atau kesaksian pembanding lain.</li>
  <li><strong>Historiografi:</strong> Tradisional (istana-sentris/legitimasi), Kolonial (Eurosentris/pembenaran penjajahan), Nasional (kebangsaan/heroik), Modern (Indonesiasentris/kritis multidimensional).</li>
</ul>`,
    chapters: [
      {
        id: 'pv-1',
        title: 'Langkah Praktis Menguji Keaslian Dokumen (Kritik Eksternal & Internal)',
        summary:
          'Gunakan 4 langkah praktis Bab 9 untuk mendeteksi anakronisme foto atau surat bersejarah sebelum memasuki kritik isi pada soal PG Analitis #2.',
        keyPoints: [
          '1. Periksa bahan fisik dokumen/foto (jenis kertas, tinta, cap/stempel, atau ciri visual sezaman).',
          '2. Bandingkan ejaan, gaya bahasa, dan istilah dengan dokumen yang benar-benar sezaman.',
          '3. Telusuri asal-usul (provenance): siapa pembuatnya, siapa pembawanya, dan di mana tersimpan.',
          '4. Lakukan kritik internal dengan menguji objektivitas, kompetensi saksi, dan melakukan koroborasi (perbandingan antarsumber).',
        ],
      },
      {
        id: 'pv-2',
        title: 'Matriks Perbandingan 4 Corak Historiografi (Bab 10)',
        summary:
          'Perbandingan pusat perhatian, sikap terhadap sumber, dan tujuan dari historiografi tradisional, kolonial, nasional, dan modern.',
        keyPoints: [
          'Tradisional: Raja & istana · mencampur fakta & mitos religio-magis · legitimasi kekuasaan.',
          'Kolonial: Penguasa asing/Belanda · berpihak pada penjajah (Eurosentris) · pembenaran penjajahan.',
          'Nasional: Perjuangan bangsa & pahlawan · semangat kebangsaan · penguatan identitas nasional (cenderung tokoh-sentris).',
          'Modern: Masyarakat luas & banyak dimensi · kritis & berimbang (Indonesiasentris) · kajian ilmiah menyeluruh.',
        ],
      },
    ],
    createdAt: '2026-02-01T08:10:00.000Z',
  },
];

export const SEED_GLOSSARY: GlossaryCard[] = [
  {
    id: 'gl-1',
    term: 'Historia & Syajaratun',
    era: 'Bab 1 · Etimologi Sejarah',
    summary:
      'Historia (Yunani) berarti penyelidikan atau pengetahuan dari penelitian (dipakai Herodotus), sedangkan Syajaratun (Arab) berarti pohon yang bercabang seperti silsilah keturunan.',
    significance:
      'Menegaskan bahwa sejarah memadukan gagasan kesinambungan asal-usul (pohon) dan metode penyelidikan ilmiah atas bukti masa lampau.',
  },
  {
    id: 'gl-2',
    term: 'Einmalig & Empati Historis',
    era: 'Bab 2–3 · Sifat & Kedudukan Sejarah',
    summary:
      'Einmalig berarti peristiwa sejarah terjadi sekali saja dan tidak dapat diulang persis sama. Empati historis adalah kemauan memahami cara pandang manusia pada zamannya.',
    significance:
      'Mencegah kesalahan menyamakan reka ulang/peringatan dengan peristiwa aslinya, serta mencegah penilaian masa lalu dengan ukuran masa kini (anakronisme).',
  },
  {
    id: 'gl-3',
    term: 'Perubahan, Keberlanjutan & Kausalitas',
    era: 'Bab 4 · Alat Berpikir Sejarah',
    summary:
      'Perubahan (evolusi/revolusi) dan keberlanjutan (tradisi yang bertahan) hadir bersamaan, terhubung dalam rantai sebab-akibat yang umumnya bersifat multikausal.',
    significance:
      'Membantu siswa menghindari penyederhanaan satu faktor tunggal dalam menganalisis peristiwa sejarah.',
  },
  {
    id: 'gl-4',
    term: 'Diakronis vs Sinkronis',
    era: 'Bab 5 · Cara Pandang Ruang & Waktu',
    summary:
      'Diakronis berarti memanjang dalam waktu (menekankan proses dan perkembangan); Sinkronis berarti melebar dalam ruang pada satu masa (menekankan keterkaitan aspek sosial-ekonomi-politik).',
    significance:
      'Keduanya tidak bertentangan, melainkan saling melengkapi untuk menghasilkan rekonstruksi sejarah yang utuh dan runtut.',
  },
  {
    id: 'gl-5',
    term: 'Kronologi, Kronik & Periodisasi',
    era: 'Bab 5 · Struktur Waktu Sejarah',
    summary:
      'Kronologi menyusun peristiwa sesuai urutan waktu terjadinya; Kronik adalah catatan berurutan waktu tanpa analisis sebab-akibat mendalam; Periodisasi membagi rentang waktu menjadi babak berdasar kriteria tertentu.',
    significance:
      'Menjamin sebab selalu mendahului akibat serta memudahkan identifikasi ciri khas zaman menurut sudut pandang sejarawan (mis. Soekanto vs Sartono Kartodirdjo).',
  },
  {
    id: 'gl-6',
    term: 'Pendekatan Multidimensional',
    era: 'Bab 6 · Sejarah & Ilmu Sosial',
    summary:
      'Pendekatan yang dipelopori Sartono Kartodirdjo dengan menjelaskan peristiwa sejarah dari banyak dimensi sekaligus (politik, ekonomi, sosial, budaya, agama) memakai konsep ilmu sosial.',
    significance:
      'Menggeser fokus sejarah dari sekadar tokoh besar ke peran masyarakat luas seperti petani dan buruh (contoh: Pemberontakan Petani Banten 1888).',
  },
  {
    id: 'gl-7',
    term: 'Heuristik & Kritik Sumber',
    era: 'Bab 9 · Metode Penelitian Sejarah',
    summary:
      'Heuristik adalah tahap mencari dan mengumpulkan sumber. Kritik eksternal menguji autentisitas fisik/asal-usul, sedangkan kritik internal menguji kredibilitas/kejujuran isi sumber.',
    significance:
      'Menjadi penyaring utama agar fakta sejarah yang masuk ke tahap interpretasi (analisis-sintesis) benar-benar dapat dipertanggungjawabkan.',
  },
  {
    id: 'gl-8',
    term: 'Eurosentris, Indonesiasentris & Legitimasi',
    era: 'Bab 10–11 · Historiografi Indonesia',
    summary:
      'Eurosentris berpusat pada sudut pandang penjajah Eropa (historiografi kolonial); Indonesiasentris menempatkan bangsa Indonesia sebagai pelaku utama; Legitimasi berarti pengesahan kekuasaan raja pada historiografi tradisional.',
    significance:
      'Membekali siswa kemampuan kritis mengenali bias penulis dalam membandingkan naskah tradisional, kolonial, nasional, dan modern.',
  },
];
