import { TkaQuestion } from '../types/nusaquest';

export const PAKET_4_QUESTIONS: TkaQuestion[] = [
  // =========================================================================
  // A. PILIHAN GANDA (1–27)
  // =========================================================================
  {
    id: 'p4-pg-1',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sejarah Sebagai Ilmu (Bab 2)',
    stimulus:
      'Dalam lokakarya sejarah, siswa membandingkan prasasti, arsip, dan tradisi lisan untuk memahami perubahan sebuah kerajaan. Guru meminta mereka merumuskan batas kajian sejarah.',
    question: 'Pernyataan yang paling tepat menggambarkan sejarah sebagai ilmu adalah ....',
    options: [
      'kajian sistematis tentang kehidupan manusia pada masa lampau melalui sumber yang diuji dan ditafsirkan dengan metode yang dapat dipertanggungjawabkan',
      'seluruh cerita tentang masa lalu yang diterima masyarakat tanpa pemeriksaan bukti',
      'catatan kejadian alam yang tidak berkaitan dengan tindakan dan pengalaman manusia',
      'pendapat pribadi tentang tokoh masa lampau yang tidak memerlukan sumber pendukung',
      'kisah rekaan mengenai kerajaan yang disusun semata-mata untuk hiburan pembaca',
    ],
    correctIndices: [0],
    explanation:
      'Sejarah sebagai ilmu mengkaji kehidupan manusia pada masa lampau secara sistematis melalui metode ilmiah dan pengujian sumber yang dapat dipertanggungjawabkan.',
  },
  {
    id: 'p4-pg-2',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Perbedaan Peristiwa Sejarah & Dramatisasi (Bab 3)',
    stimulus:
      'Sebuah sekolah mengadakan drama pembacaan teks Proklamasi. Seorang siswa menyatakan drama tersebut sama dengan peristiwa Proklamasi karena dialognya dibuat serupa.',
    question: 'Penilaian paling tepat untuk membedakan peristiwa sejarah dan dramatisasi adalah ....',
    options: [
      'drama menjadi peristiwa yang sama karena menggunakan teks dan tanggal yang sama',
      'peristiwa asli berlangsung dalam konteks ruang, waktu, pelaku, dan keadaan yang tidak dapat diulang persis',
      'semua peringatan sejarah merupakan pengulangan peristiwa masa lampau',
      'peristiwa sejarah hanya dapat disebut unik apabila tidak pernah diperingati',
      'drama lebih akurat daripada sumber sejarah karena dapat dilihat langsung',
    ],
    correctIndices: [1],
    explanation:
      'Peristiwa sejarah bersifat einmalig (terjadi sekali saja); drama atau reka ulang hanya meniru peristiwa tersebut dalam ruang, waktu, dan pelaku yang berbeda.',
  },
  {
    id: 'p4-pg-3',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sejarah Sebagai Kisah (Bab 2)',
    stimulus:
      'Seorang penulis museum menyusun kisah tentang kehidupan masyarakat Majapahit dari prasasti, temuan arkeologi, dan penelitian terdahulu untuk dibaca pengunjung.',
    question: 'Hasil kerja penulis tersebut paling tepat menunjukkan sejarah sebagai ....',
    options: [
      'peristiwa, karena semua peninggalan merupakan kejadian masa lampau',
      'kisah, karena masa lalu direkonstruksi dan disampaikan kembali berdasarkan sumber serta penafsiran',
      'mitos, karena semua tulisan tentang kerajaan mengandung cerita gaib',
      'ilmu alam, karena prasasti dan artefak merupakan benda fisik',
      'seni murni, karena penulisan sejarah hanya mengutamakan keindahan bahasa',
    ],
    correctIndices: [1],
    explanation:
      'Tulisan yang menyusun dan menuturkan kembali masa lalu berdasarkan peninggalan, prasasti, dan penafsiran merupakan kedudukan sejarah sebagai kisah.',
  },
  {
    id: 'p4-pg-4',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Pengendalian Subjektivitas Melalui Perbandingan Sumber (Bab 3)',
    stimulus:
      'Dua laporan tentang pembangunan jalan raya kolonial memiliki data tanggal yang sama. Laporan pejabat menonjolkan kelancaran transportasi, sedangkan kesaksian warga menyoroti kerja paksa.',
    question: 'Rancangan penulisan yang paling tepat untuk menghasilkan gambaran lebih utuh adalah ....',
    options: [
      'memilih laporan pejabat karena dibuat oleh lembaga resmi',
      'mengutamakan kesaksian warga dan mengabaikan semua dokumen tertulis',
      'membandingkan arsip, kesaksian, dan penelitian lain serta menjelaskan konteks dan keterbatasan setiap sumber',
      'menggabungkan semua keterangan tanpa memeriksa kemungkinan pertentangan',
      'menambahkan adegan rekaan agar penderitaan masyarakat lebih mudah dibayangkan',
    ],
    correctIndices: [2],
    explanation:
      'Gambaran utuh dan objektif diperoleh dengan membandingkan sumber yang beragam (arsip resmi dan kesaksian warga) secara kritis serta menjelaskan konteks dan batas buktinya.',
  },
  {
    id: 'p4-pg-5',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sifat Subjektif Kisah Sejarah (Bab 3)',
    stimulus:
      'Sebuah buku sejarah menafsirkan kebijakan pendidikan sebagai keberhasilan administrasi, sedangkan buku lain menilai dampaknya terhadap akses sekolah penduduk pribumi.',
    question: 'Perbedaan kesimpulan tersebut paling tepat dijelaskan oleh sifat sejarah sebagai kisah yang ....',
    options: [
      'selalu berubah karena fakta masa lalu dapat diganti oleh penulis',
      'dipengaruhi pertanyaan, sudut pandang, dan penafsiran penulis terhadap sumber yang digunakan',
      'tidak membutuhkan metode penelitian karena setiap penulis bebas berpendapat',
      'hanya dapat ditulis oleh orang yang mengalami peristiwa secara langsung',
      'tidak dapat menggunakan sumber yang sama untuk menghasilkan kajian berbeda',
    ],
    correctIndices: [1],
    explanation:
      'Kisah sejarah selalu dipengaruhi oleh sudut pandang, pertanyaan penelitian, dan kerangka penafsiran penulis dalam membaca fakta.',
  },
  {
    id: 'p4-pg-6',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Perubahan Sarana & Keberlanjutan Nilai (Bab 4)',
    stimulus:
      'Di sebuah kampung, sistem gotong royong masih dilakukan saat membangun rumah, tetapi alat dan bahan bangunan berubah mengikuti teknologi baru.',
    question: 'Simpulan terbaik tentang perubahan dan keberlanjutan pada kehidupan kampung tersebut adalah ....',
    options: [
      'semua kebiasaan lama akan hilang ketika teknologi baru digunakan',
      'kehidupan masyarakat dapat berubah dalam sarana, tetapi mempertahankan nilai kerja sama yang diwariskan',
      'keberlanjutan hanya terjadi jika masyarakat menolak inovasi',
      'perubahan bahan bangunan selalu menghapus identitas sosial masyarakat',
      'tradisi gotong royong tidak berkaitan dengan perkembangan zaman',
    ],
    correctIndices: [1],
    explanation:
      'Masyarakat mengalami perubahan teknologi pada aspek sarana material, namun mempertahankan nilai kerja sama (gotong royong) sebagai unsur keberlanjutan budaya.',
  },
  {
    id: 'p4-pg-7',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Identifikasi Unsur Keberlanjutan (Bab 4)',
    stimulus:
      'Data sebuah desa menunjukkan bahwa upacara panen tetap dilaksanakan setiap tahun. Namun, alat pertanian berubah dari ani-ani menjadi sabit dan mesin pemotong.',
    question: 'Unsur yang paling jelas menunjukkan keberlanjutan dalam data tersebut adalah ....',
    options: [
      'penggunaan mesin pemotong oleh sebagian petani',
      'perubahan alat panen dari masa ke masa',
      'pelaksanaan upacara panen yang tetap berlangsung setiap tahun',
      'berkurangnya penggunaan ani-ani di sawah',
      'perbedaan hasil panen akibat teknologi pertanian',
    ],
    correctIndices: [2],
    explanation:
      'Upacara panen yang terus berlangsung setiap tahun merupakan tradisi yang dipertahankan (keberlanjutan) di tengah perubahan alat pertanian.',
  },
  {
    id: 'p4-pg-8',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Sinkronik (Bab 5)',
    stimulus:
      'Penelitian tentang kehidupan masyarakat pada masa pendudukan Jepang tahun 1943 membahas pendidikan, ekonomi, organisasi pemuda, dan kebijakan militer secara bersamaan.',
    question: 'Pendekatan berpikir sejarah yang paling sesuai adalah ....',
    options: [
      'diakronik karena menelusuri perkembangan dalam rentang beberapa abad',
      'sinkronik karena mengkaji beragam aspek kehidupan dalam satu kurun waktu terbatas',
      'kronologi karena hanya mencatat urutan tanggal',
      'periodisasi karena membagi masa berdasarkan pergantian kerajaan',
      'genealogi karena menelusuri silsilah tokoh',
    ],
    correctIndices: [1],
    explanation:
      'Mengkaji berbagai aspek (pendidikan, ekonomi, organisasi pemuda, militer) secara bersamaan dalam satu tahun tertentu (1943) merupakan pendekatan sinkronik.',
  },
  {
    id: 'p4-pg-9',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Ciri Pendekatan Diakronik (Bab 5)',
    stimulus:
      'Sejarawan menelusuri perubahan sistem pemerintahan Indonesia dari masa demokrasi parlementer, demokrasi terpimpin, Orde Baru, hingga Reformasi.',
    question: 'Pernyataan yang tidak sesuai dengan pendekatan diakronik adalah ....',
    options: [
      'menelusuri perubahan sistem dari periode ke periode',
      'membandingkan kebijakan pada masa yang berbeda',
      'memperhatikan urutan waktu dalam perkembangan pemerintahan',
      'membatasi kajian pada satu keadaan dalam satu waktu tanpa menelusuri perubahan',
      'menghubungkan perubahan politik dengan proses yang mendahuluinya',
    ],
    correctIndices: [3],
    explanation:
      'Membatasi kajian pada satu keadaan statis tanpa menelusuri perkembangan waktu tidak sesuai dengan prinsip diakronik yang memanjang dalam waktu.',
  },
  {
    id: 'p4-pg-10',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Penyajian Kronologis (Bab 5)',
    stimulus:
      'Kelompok siswa membuat garis waktu peristiwa menjelang kemerdekaan mulai dari pembentukan BPUPKI, sidang PPKI, hingga pengesahan UUD 1945.',
    question: 'Penyajian tersebut disebut kronologis karena ....',
    options: [
      'mengurutkan kejadian berdasarkan waktu agar rangkaian proses dapat dipahami secara runtut',
      'mengelompokkan tokoh berdasarkan asal daerahnya',
      'membandingkan berbagai aspek kehidupan pada satu masa',
      'membagi sejarah menjadi masa kerajaan dan masa kolonial',
      'menilai keaslian dokumen melalui bahan pembuatannya',
    ],
    correctIndices: [0],
    explanation:
      'Kronologi menata peristiwa dari awal hingga akhir berdasarkan urutan waktu terjadinya sehingga proses sejarah mudah dipahami secara runtut.',
  },
  {
    id: 'p4-pg-11',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Cara Berpikir Sinkronis (Bab 5)',
    stimulus:
      'Penelitian tentang kehidupan masyarakat Yogyakarta pada 1946 mengkaji keamanan, pendidikan, ekonomi, dan kebudayaan dalam kurun yang sama.',
    question: 'Cara berpikir sejarah yang paling tepat digunakan adalah ....',
    options: [
      'diakronik karena menguraikan perubahan lintas beberapa abad',
      'sinkronik karena menelaah beberapa aspek pada satu kurun waktu',
      'kronologi karena hanya menyusun tanggal peristiwa',
      'periodisasi karena menentukan batas masa prasejarah',
      'biografi karena hanya menulis kehidupan seorang tokoh',
    ],
    correctIndices: [1],
    explanation:
      'Menelaah keterkaitan keamanan, pendidikan, ekonomi, dan kebudayaan secara bersamaan pada tahun 1946 adalah cara berpikir sinkronis.',
  },
  {
    id: 'p4-pg-12',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Alasan Kajian Diakronik (Bab 5)',
    stimulus:
      'Peneliti mengikuti perkembangan industri batik di sebuah kota dari masa awal kemerdekaan hingga masa kini, termasuk perubahan teknik dan pasar.',
    question: 'Alasan kajian tersebut menggunakan pendekatan diakronik adalah ....',
    options: [
      'membahas banyak aspek dalam satu tahun tertentu',
      'menjelaskan struktur sosial tanpa memperhatikan urutan waktu',
      'menelusuri proses perubahan dari satu periode ke periode berikutnya',
      'membandingkan wilayah yang berbeda pada waktu yang sama',
      'membatasi kajian pada satu potret kehidupan masyarakat',
    ],
    correctIndices: [2],
    explanation:
      'Mengikuti perkembangan industri batik dari masa awal kemerdekaan hingga kini menelusuri proses perubahan dari satu periode ke periode berikutnya (diakronik).',
  },
  {
    id: 'p4-pg-13',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Ilmu Bantu Sosiologi Dalam Sejarah (Bab 6)',
    stimulus:
      'Dalam penelitian tentang kehidupan petani pada 1930, siswa memakai konsep kelas sosial dan hubungan antarkelompok untuk membaca struktur masyarakat.',
    question: 'Konsep yang dipinjam dari disiplin ilmu lain tersebut terutama berasal dari ....',
    options: ['sosiologi', 'arkeologi', 'filologi', 'kronologi', 'periodisasi'],
    correctIndices: [0],
    explanation:
      'Konsep kelas sosial, stratifikasi, dan hubungan antarkelompok dalam struktur masyarakat dipinjam dari ilmu sosiologi.',
  },
  {
    id: 'p4-pg-14',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Bentuk Catatan Kronik (Bab 5)',
    stimulus:
      'Sebuah catatan pelabuhan abad ke-17 memuat tanggal kedatangan kapal, nama pedagang, dan kejadian yang dilihat pencatat pada masa itu.',
    question: 'Bentuk catatan yang paling dekat dengan sumber tersebut adalah ....',
    options: [
      'kronik, karena merekam kejadian secara berurutan berdasarkan pengamatan penulis',
      'babad, karena selalu memuat silsilah raja dan unsur keajaiban',
      'periodisasi, karena membagi waktu menjadi beberapa babak',
      'historiografi modern, karena pasti menggunakan banyak ilmu sosial',
      'mitos, karena semua catatan lama tidak dapat diuji',
    ],
    correctIndices: [0],
    explanation:
      'Kronik adalah catatan perjalanan atau kejadian yang disusun berurutan berdasarkan waktu pengamatan penulis tanpa analisis sebab-akibat mendalam.',
  },
  {
    id: 'p4-pg-15',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kegunaan Rekreatif Sejarah (Bab 7)',
    stimulus:
      'Seorang pembaca menikmati buku sejarah tentang perjalanan rempah dan merasa seolah mengunjungi pelabuhan-pelabuhan masa lalu melalui cerita.',
    question: 'Kegunaan sejarah yang paling tepat dirasakan pembaca adalah ....',
    options: [
      'edukatif karena mendapat pedoman moral secara langsung',
      'inspiratif karena terdorong meniru tokoh',
      'rekreatif karena memperoleh kesenangan dan pengalaman batin melalui kisah masa lampau',
      'instruktif karena mempelajari keterampilan navigasi',
      'politis karena memahami strategi pemerintahan',
    ],
    correctIndices: [2],
    explanation:
      'Memperoleh kesenangan dan pengalaman batin melalui penuturan kisah masa lalu mencerminkan fungsi rekreatif sejarah.',
  },
  {
    id: 'p4-pg-16',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Fungsi Inspiratif Sejarah (Bab 7)',
    stimulus:
      'Kisah perjuangan tokoh pendidikan perempuan mendorong siswa menginisiasi kegiatan membaca bagi anak-anak di lingkungan tempat tinggalnya.',
    question: 'Fungsi sejarah yang paling tepat tercermin dalam contoh tersebut adalah ....',
    options: [
      'rekreatif karena kisah memberikan hiburan',
      'inspiratif karena keteladanan masa lalu mendorong tindakan positif pada masa kini',
      'instruktif karena sejarah mengajarkan prosedur teknis membaca',
      'administratif karena kisah digunakan untuk laporan kegiatan',
      'ekonomis karena sejarah menentukan biaya pendidikan',
    ],
    correctIndices: [1],
    explanation:
      'Fungsi inspiratif terjadi ketika keteladanan dan semangat tokoh masa lalu menggugah pembaca melakukan tindakan positif masa kini.',
  },
  {
    id: 'p4-pg-17',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Heuristik (Bab 9)',
    stimulus:
      'Siswa mendatangi perpustakaan, museum, dan keluarga mantan pejuang untuk mencari dokumen, foto, serta kesaksian yang berkaitan dengan penelitiannya.',
    question: 'Tahap penelitian sejarah yang sedang dilakukan siswa adalah ....',
    options: ['interpretasi', 'heuristik', 'historiografi', 'kritik internal', 'periodisasi'],
    correctIndices: [1],
    explanation:
      'Menemukan dan menghimpun dokumen, foto, dan kesaksian narasumber di berbagai tempat merupakan tahap heuristik.',
  },
  {
    id: 'p4-pg-18',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kritik Eksternal Dokumen (Bab 9)',
    stimulus:
      'Peneliti memeriksa bahan kertas, jenis tinta, cap, dan tanda tangan pada surat yang diduga dibuat pada masa revolusi.',
    question: 'Pemeriksaan tersebut termasuk kritik ....',
    options: [
      'internal karena menilai maksud dan makna isi surat',
      'eksternal karena menguji keaslian melalui ciri fisik sumber',
      'interpretasi karena menghubungkan fakta menjadi penjelasan',
      'heuristik karena mencari sumber baru',
      'historiografi karena menulis hasil penelitian',
    ],
    correctIndices: [1],
    explanation:
      'Pengujian bahan kertas, tinta, cap, dan tanda tangan untuk menentukan keaslian fisik dokumen merupakan kritik eksternal.',
  },
  {
    id: 'p4-pg-19',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kedudukan Sumber Sekunder (Bab 8)',
    stimulus:
      'Sebuah buku terbit tahun 2019 mengulas Perang Diponegoro dengan merangkum arsip, kesaksian, dan hasil penelitian sejarawan sebelumnya.',
    question: 'Berdasarkan kedekatannya dengan peristiwa, buku tersebut tergolong sumber ....',
    options: [
      'primer karena membahas peristiwa masa lampau',
      'sekunder karena disusun melalui pengolahan sumber dan penelitian terdahulu',
      'benda karena dicetak dalam bentuk fisik',
      'lisan karena dapat dibacakan',
      'tersier karena seluruh buku sejarah merupakan ensiklopedia',
    ],
    correctIndices: [1],
    explanation:
      'Buku terbitan 2019 tersebut tidak sejaman dengan Perang Diponegoro (1825–1830), melainkan merangkum dan mengolah sumber sebelumnya sehingga menjadi sumber sekunder.',
  },
  {
    id: 'p4-pg-20',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sumber Primer Lisan (Bab 8)',
    stimulus:
      'Seorang mantan anggota organisasi menceritakan rapat yang diikutinya pada 1947 melalui wawancara yang direkam peneliti.',
    question: 'Kesaksian tersebut paling tepat digolongkan sebagai sumber ....',
    options: [
      'primer lisan karena berasal dari pelaku yang mengalami peristiwa secara langsung',
      'sekunder tertulis karena hasil wawancara disimpan dalam transkrip',
      'tersier karena wawancara dilakukan oleh peneliti',
      'benda karena alat perekam merupakan benda fisik',
      'sekunder karena informan tidak menerbitkan buku',
    ],
    correctIndices: [0],
    explanation:
      'Wawancara terhadap pelaku yang hadir dan mengalami rapat tahun 1947 secara langsung digolongkan sebagai sumber primer lisan.',
  },
  {
    id: 'p4-pg-21',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Interpretasi (Bab 9)',
    stimulus:
      'Setelah sumber diuji, sejarawan menghubungkan keterangan beberapa arsip untuk menjelaskan latar belakang dan dampak suatu keputusan politik.',
    question: 'Kegiatan tersebut merupakan tahap ....',
    options: ['heuristik', 'kritik eksternal', 'interpretasi', 'historiografi', 'ekskavasi'],
    correctIndices: [2],
    explanation:
      'Menghubungkan fakta-fakta teruji untuk menafsirkan latar belakang serta dampak peristiwa adalah tahap interpretasi.',
  },
  {
    id: 'p4-pg-22',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Tolok Ukur Historiografi Ilmiah (Bab 9)',
    stimulus:
      'Dua tulisan sejarah memiliki data yang sama, tetapi salah satunya menjelaskan konteks, menyusun uraian runtut, dan menyatakan bagian yang belum dapat dipastikan.',
    question: 'Tolok ukur historiografi yang paling dapat dipertanggungjawabkan adalah ....',
    options: [
      'menggunakan bahasa dramatis meskipun tidak didukung sumber',
      'menyajikan fakta teruji secara runtut, kritis, dan terbuka mengenai batas bukti',
      'menghilangkan sumber yang bertentangan dengan pendapat penulis',
      'memastikan pembaca menyetujui seluruh kesimpulan',
      'menambahkan tokoh rekaan untuk melengkapi cerita',
    ],
    correctIndices: [1],
    explanation:
      'Historiografi yang bertanggung jawab menyajikan fakta teruji secara runtut dan kritis serta jujur membuka batas keterbatasan bukti.',
  },
  {
    id: 'p4-pg-23',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Makna Pendekatan Multidimensional (Bab 6)',
    stimulus:
      'Penelitian tentang perdagangan antarpulau memadukan sejarah, geografi, ekonomi, dan antropologi untuk menjelaskan jalur, komoditas, serta hubungan masyarakat.',
    question: 'Makna pendekatan multidimensional pada penelitian tersebut adalah ....',
    options: [
      'menggunakan banyak penulis dari bidang yang sama',
      'memanfaatkan beberapa disiplin ilmu agar peristiwa dipahami dari berbagai sisi',
      'mengumpulkan dokumen sebanyak mungkin tanpa menguji isinya',
      'membahas banyak negara tetapi hanya satu aspek politik',
      'menyusun banyak bab tanpa hubungan antarbab',
    ],
    correctIndices: [1],
    explanation:
      'Pendekatan multidimensional memanfaatkan konsep beberapa disiplin ilmu sosial (geografi, ekonomi, antropologi, dll.) agar peristiwa sejarah terjelaskan secara komprehensif.',
  },
  {
    id: 'p4-pg-24',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Ciri Historiografi Tradisional (Bab 10)',
    stimulus:
      'Naskah kerajaan menggambarkan seorang raja mendapat wahyu, memiliki kesaktian, dan selalu menang karena perlindungan kekuatan gaib.',
    question: 'Ciri historiografi tradisional yang paling jelas adalah ....',
    options: [
      'analisis ekonomi berbasis data',
      'penggunaan statistik penduduk',
      'unsur religio-magis untuk mengukuhkan kewibawaan raja',
      'perspektif masyarakat kecil',
      'kritik sumber sistematis',
    ],
    correctIndices: [2],
    explanation:
      'Penggambaran wahyu, kesaktian, dan perlindungan gaib adalah unsur religio-magis khas historiografi tradisional untuk melegitimasi kewibawaan raja.',
  },
  {
    id: 'p4-pg-25',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Nasional (Bab 10)',
    stimulus:
      'Tulisan tentang perlawanan Sultan Ageng Tirtayasa menempatkan tokoh dan masyarakat Banten sebagai pihak yang menentang dominasi VOC.',
    question: 'Jenis historiografi yang paling sesuai dengan sudut pandang tersebut adalah ....',
    options: ['kolonial', 'tradisional', 'nasional', 'genealogis', 'mitologis'],
    correctIndices: [2],
    explanation:
      'Mengangkat perjuangan tokoh dan rakyat Nusantara dalam melawan dominasi kolonial (VOC) mencerminkan historiografi nasional.',
  },
  {
    id: 'p4-pg-26',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sudut Pandang Historiografi Kolonial (Bab 10)',
    stimulus:
      'Laporan pemerintah kolonial membahas keberhasilan perkebunan dan kegiatan pejabat Eropa, sementara penduduk pribumi hanya disebut sebagai tenaga kerja.',
    question: 'Alasan paling kuat bahwa tulisan tersebut berpusat pada sejarah bangsa Belanda adalah ....',
    options: [
      'aktivitas dan kepentingan bangsa Belanda menjadi pokok uraian, sedangkan masyarakat lokal hanya menjadi latar',
      'pengalaman rakyat pribumi menjadi pusat seluruh pembahasan',
      'penulis menggunakan sudut pandang Indonesiasentris',
      'perlawanan masyarakat lokal menjadi tema utama laporan',
      'laporan disusun dari wawancara petani dan buruh setempat',
    ],
    correctIndices: [0],
    explanation:
      'Historiografi kolonial (Belandasentris) menjadikan kiprah dan kepentingan pemerintah/orang Eropa sebagai fokus utama cerita, sedangkan penduduk lokal hanya pelengkap latar.',
  },
  {
    id: 'p4-pg-27',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Ciri Historiografi Modern (Bab 10)',
    stimulus:
      'Kajian sejarah kota mengangkat pengalaman pedagang kecil, buruh, perempuan, dan kelompok pendatang melalui arsip serta wawancara yang diuji.',
    question: 'Ciri historiografi modern yang paling kuat tampak pada kajian tersebut adalah ....',
    options: [
      'berpusat pada silsilah raja',
      'menonjolkan unsur kesaktian penguasa',
      'menggunakan pendekatan kritis dan memperluas perhatian pada berbagai kelompok masyarakat',
      'membatasi sumber pada naskah istana',
      'menempatkan penguasa kolonial sebagai satu-satunya pelaku sejarah',
    ],
    correctIndices: [2],
    explanation:
      'Historiografi modern menelaah sumber secara kritis dan memperluas jangkauan kajian pada beragam lapisan masyarakat seperti buruh, pedagang kecil, dan perempuan.',
  },

  // =========================================================================
  // B. PILIHAN GANDA KOMPLEKS (1–5)
  // =========================================================================
  {
    id: 'p4-pgk-1',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Konsep Dasar Sejarah (Bab 1–2)',
    stimulus:
      'Siswa membuat pameran tentang pengertian sejarah dan cara sejarawan menyusun pengetahuan masa lalu.',
    question: 'Pilih semua pernyataan yang tepat mengenai konsep sejarah.',
    options: [
      'Sejarah sebagai peristiwa merujuk pada kejadian nyata dalam kehidupan manusia pada masa lampau.',
      'Sejarah sebagai kisah merupakan rekonstruksi masa lalu berdasarkan sumber dan penafsiran.',
      'Sejarah sebagai ilmu disusun secara sistematis dengan metode dan pengujian sumber.',
      'Sejarah sebagai ilmu cukup mengandalkan ingatan tanpa kritik sumber.',
      'Setiap kisah sejarah harus memiliki penafsiran yang sama dari semua penulis.',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Sejarah sebagai peristiwa bersifat nyata di masa lampau, sebagai kisah berupa rekonstruksi berbasis sumber dan penafsiran, serta sebagai ilmu disusun melalui metode sistematis dan kritik sumber.',
  },
  {
    id: 'p4-pgk-2',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Diakronik dan Sinkronik (Bab 5)',
    stimulus:
      'Dua penelitian membahas sebuah kota: satu menelusuri perkembangan tata ruang selama dua abad, lainnya mengkaji kehidupan ekonomi dan sosial pada 1930.',
    question: 'Pilih semua pernyataan yang tepat tentang pendekatan diakronik dan sinkronik.',
    options: [
      'Penelitian dua abad cenderung diakronik karena menelusuri perubahan lintas waktu.',
      'Penelitian tahun 1930 cenderung sinkronik karena memotret berbagai aspek pada satu masa.',
      'Diakronik mengabaikan urutan waktu dan hanya memotret satu keadaan.',
      'Sinkronik memperluas kajian pada beberapa aspek dalam kurun waktu terbatas.',
      'Kedua pendekatan tidak dapat digunakan untuk mengkaji tema yang saling berkaitan.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Penelitian dua abad bersifat diakronik (lintas waktu), sedangkan kajian tahun 1930 bersifat sinkronik (memperluas aspek dalam kurun waktu terbatas).',
  },
  {
    id: 'p4-pgk-3',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Konsep Periodisasi Sejarah (Bab 5)',
    stimulus:
      'Guru meminta siswa membagi sejarah transportasi menjadi masa jalan tradisional, masa kereta kolonial, masa kendaraan bermotor, dan masa transportasi digital.',
    question: 'Pilih semua pernyataan yang tepat mengenai periodisasi.',
    options: [
      'Periodisasi membagi rentang waktu ke dalam babak berdasarkan kriteria tertentu.',
      'Dasar pembabakan dapat disesuaikan dengan fokus dan tujuan penelitian.',
      'Periodisasi wajib menggunakan pergantian raja sebagai satu-satunya dasar.',
      'Periodisasi membantu memahami ciri dan perubahan pada setiap masa.',
      'Periodisasi berarti mengurutkan kejadian menurut jam dan menit.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Periodisasi mengelompokkan sejarah ke dalam babak-babak berdasarkan kriteria tertentu sesuai fokus kajian agar ciri serta perubahan tiap zaman mudah dipahami.',
  },
  {
    id: 'p4-pgk-4',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Kritik Eksternal & Internal Sumber (Bab 9)',
    stimulus:
      'Peneliti memeriksa segel, kertas, tinta, dan tanda tangan pada surat, lalu membandingkan isinya dengan dokumen sezaman.',
    question: 'Pilih semua pernyataan yang tepat mengenai kritik sumber.',
    options: [
      'Pemeriksaan bahan dan segel merupakan bagian dari kritik eksternal.',
      'Penilaian kredibilitas isi merupakan bagian dari kritik internal.',
      'Kritik sumber bertujuan menyesuaikan dokumen dengan kesimpulan yang diinginkan.',
      'Perbandingan dengan sumber lain membantu menguji konsistensi keterangan.',
      'Dokumen resmi tidak perlu diuji karena pasti benar.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Kritik eksternal meneliti unsur fisik (bahan/segel), kritik internal menguji kredibilitas isi, dan perbandingan sumber menguji konsistensi fakta.',
  },
  {
    id: 'p4-pgk-5',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Ciri Historiografi Modern (Bab 10)',
    stimulus:
      'Kajian tentang perubahan kehidupan petani memadukan arsip pemerintah, wawancara warga, data ekonomi, dan konsep sosiologi.',
    question: 'Pilih semua pernyataan yang sesuai dengan historiografi modern.',
    options: [
      'Memakai pendekatan multidimensional untuk menjelaskan berbagai aspek peristiwa.',
      'Memberi perhatian pada peran masyarakat dan kelompok yang beragam.',
      'Menghindari pengujian sumber agar penulisan lebih cepat.',
      'Memanfaatkan sumber beragam secara kritis dan sistematis.',
      'Menjelaskan seluruh peristiwa hanya melalui kesaktian raja.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Historiografi modern memadukan pendekatan multidimensional, mengkaji peran kelompok masyarakat beragam, serta menguji aneka sumber secara kritis dan sistematis.',
  },

  // =========================================================================
  // C. BENAR-SALAH MULTI-PERNYATAAN (1–5)
  // =========================================================================
  {
    id: 'p4-bs-1',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Kegunaan Sejarah (Bab 7)',
    stimulus:
      'Dalam pembelajaran, siswa membahas kegunaan sejarah untuk memahami identitas dan perubahan kehidupan masyarakat.',
    question: 'Tentukan Benar atau Salah pada setiap pernyataan berikut.',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Sejarah membantu masyarakat memahami proses terbentuknya identitas dan tradisi.',
        isTrue: true,
      },
      {
        text: 'Fungsi rekreatif dapat dirasakan ketika kisah masa lalu memberi kesenangan dan kepuasan batin.',
        isTrue: true,
      },
      {
        text: 'Fungsi inspiratif berarti sejarah hanya digunakan untuk mempelajari prosedur teknis suatu pekerjaan.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar. 3. Salah (mempelajari petunjuk praktis/teknis adalah fungsi instruktif, sedangkan inspiratif memberi semangat dan keteladanan).',
  },
  {
    id: 'p4-bs-2',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Sifat Peristiwa Sejarah (Bab 3)',
    stimulus: 'Peringatan peristiwa Rengasdengklok dilakukan dalam kegiatan sekolah setiap bulan Agustus.',
    question: 'Tentukan Benar atau Salah mengenai sifat peristiwa sejarah.',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Peringatan peristiwa tidak berarti kejadian asli berlangsung kembali dalam konteks yang sama.',
        isTrue: true,
      },
      {
        text: 'Peristiwa sejarah dapat berhubungan dengan kondisi sosial, politik, dan ekonomi pada zamannya.',
        isTrue: true,
      },
      {
        text: 'Semua kejadian masa lampau otomatis memiliki dampak luas bagi perjalanan bangsa.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar. 3. Salah (hanya kejadian yang memenuhi syarat berdampak luas dan menentukan arah kehidupan masyarakat yang menjadi peristiwa sejarah penting).',
  },
  {
    id: 'p4-bs-3',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Subjektivitas Dalam Penulisan Sejarah (Bab 3)',
    stimulus:
      'Dua penulis menafsirkan kebijakan kolonial dengan penekanan berbeda karena memakai pertanyaan penelitian dan latar akademik yang tidak sama.',
    question: 'Tentukan Benar atau Salah mengenai subjektivitas dalam penulisan sejarah.',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Latar belakang penulis dapat memengaruhi sudut pandang dan pemilihan fakta.',
        isTrue: true,
      },
      {
        text: 'Perbedaan penafsiran selalu membuktikan bahwa salah satu penulis memalsukan sumber.',
        isTrue: false,
      },
      {
        text: 'Pilihan bahasa dapat memengaruhi kesan pembaca terhadap tokoh dan peristiwa.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Benar. 2. Salah (perbedaan penafsiran wajar muncul dari kerangka pertanyaan berbeda selama sumber tetap sah dan jujur). 3. Benar.',
  },
  {
    id: 'p4-bs-4',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Kolonial (Bab 10)',
    stimulus:
      'Sebuah buku kolonial mengutamakan kebijakan pejabat Eropa dan menyebut tokoh perlawanan lokal sebagai pengganggu ketertiban.',
    question: 'Tentukan Benar atau Salah mengenai historiografi kolonial.',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi kolonial cenderung menampilkan kepentingan penguasa kolonial sebagai pusat uraian.',
        isTrue: true,
      },
      {
        text: 'Pejuang lokal dapat digambarkan negatif karena menentang kekuasaan kolonial.',
        isTrue: true,
      },
      {
        text: 'Historiografi kolonial selalu mengutamakan pengalaman rakyat pribumi sebagai tema utama.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar. 3. Salah (historiografi kolonial berpusat pada kepentingan bangsa penjajah Eropa).',
  },
  {
    id: 'p4-bs-5',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Modern (Bab 10)',
    stimulus:
      'Penelitian sejarah modern tentang pasar tradisional memakai arsip, wawancara pedagang, data ekonomi, dan analisis sosial.',
    question: 'Tentukan Benar atau Salah mengenai historiografi modern.',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi modern dapat menggunakan pendekatan multidimensional dan metode kritis.',
        isTrue: true,
      },
      {
        text: 'Historiografi modern hanya berpusat pada raja dan keluarga istana.',
        isTrue: false,
      },
      {
        text: 'Pengalaman masyarakat biasa dapat menjadi fokus kajian sejarah modern.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Benar. 2. Salah (berpusat pada raja dan keluarga istana merupakan ciri historiografi tradisional). 3. Benar.',
  },

  // =========================================================================
  // D. PILIHAN GANDA ANALITIS (Konversi Uraian 1–3 dengan Pilihan >= 1 Paragraf)
  // =========================================================================
  {
    id: 'p4-uraian-1',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Rumusan Sejarah Roeslan Abdulgani & Manfaat Kebijakan (Bab 1 & 7)',
    stimulus:
      'Roeslan Abdulgani memandang sejarah sebagai kajian sistematis tentang perkembangan masyarakat dan kemanusiaan pada masa lampau. Hasil kajian perlu dinilai secara kritis.',
    question:
      'Uraikan pengertian sejarah menurut Roeslan Abdulgani, kemudian jelaskan bagaimana hasil kajian sejarah dapat menjadi pedoman untuk mengambil keputusan masa kini dan menentukan arah masa depan.',
    options: [
      'Roeslan Abdulgani mendefinisikan sejarah sebagai cerita kepahlawanan tradisional yang berfungsi menjaga kesetiaan warga terhadap pemimpin tanpa perlu dikritik atau diperiksa ulang sumbernya. Karena sifatnya yang normatif dan tertutup dari revisi ilmiah, kajian sejarah cukup diterima sebagai tradisi lisan yang diwariskan dari generasi ke generasi.\n\nAkibatnya, hasil kajian sejarah tidak berperan sebagai bahan evaluasi kebijakan masa kini, melainkan hanya sebagai pengisi acara peringatan hari besar nasional setiap tahun.',
      'Menurut Roeslan Abdulgani, sejarah adalah cabang ilmu yang mengkaji secara sistematis perkembangan masyarakat serta kemanusiaan pada masa lampau beserta peristiwa-peristiwanya, diikuti dengan penilaian kritis terhadap hasil penelitian atas perkembangan tersebut. Artinya, kerja sejarah tidak berhenti pada pengumpulan data masa lalu, melainkan menelaah makna, sebab-akibat, serta relevansinya secara objektif.\n\nHasil penilaian kritis atas kajian masa lampau tersebut kemudian menjadi bekal berharga dan bahan pertimbangan rasional dalam mengambil keputusan pada masa kini. Selain itu, pemahaman yang jernih atas keberhasilan, kegagalan, dan pola perubahan masyarakat terdahulu membantu manusia mempertimbangkan serta menentukan arah perkembangan masa depan secara lebih terencana dan bertanggung jawab.',
      'Dalam pemikiran Roeslan Abdulgani, sejarah semata-mata merupakan daftar peristiwa politik istana yang disusun secara kronik tanpa keterkaitan dengan aspek ekonomi, sosial, maupun kemanusiaan masyarakat luas. Penilaian kritis dianggap tidak relevan karena tugas penulis hanya memindahkan isi dokumen pemerintah ke dalam buku.\n\nDengan cakupan yang sempit itu, keputusan masa kini dan arah masa depan masyarakat modern sepenuhnya disusun tanpa mempertimbangkan pengalaman historis, sebab kondisi masa depan dinilai pasti identik dengan struktur pemerintahan lama.',
      'Roeslan Abdulgani memandang sejarah sebagai ilmu ramalan sosial yang mampu memastikan kejadian masa depan secara persis berdasarkan pengulangan siklus waktu yang identik. Kajian sistematis atas masa lampau dilakukan terutama untuk menemukan pola tanggal keberuntungan tanpa mengkaji dinamika kemanusiaan.\n\nKarena meyakini masa depan telah ditentukan secara mutlak oleh pengulangan peristiwa lama, manusia pada masa kini tidak perlu lagi menimbang keputusan kebijakan secara kritis dan hanya menunggu jalannya sejarah berulang kembali.',
      'Pengertian sejarah menurut Roeslan Abdulgani adalah kumpulan karya sastra berlatar masa lalu yang mengutamakan keindahan dialog rekaan untuk membangkitkan emosi pembaca. Aspek metodologi pengujian bukti tidak diwajibkan apabila kisah tersebut berhasil menumbuhkan kebanggaan daerah.\n\nDalam pengambilan keputusan masa kini, kisah yang disusun secara imajinatif tersebut dipakai hanya untuk memberi hiburan rekreatif di waktu luang, bukan sebagai landasan analitis dalam merencanakan arah kebijakan masyarakat masa depan.',
    ],
    correctIndices: [1],
    explanation:
      'Pedoman jawaban menekankan bahwa sejarah menurut Roeslan Abdulgani ialah cabang ilmu yang mengkaji secara sistematis perkembangan masyarakat dan kemanusiaan masa lampau serta menilai secara kritis hasilnya untuk dijadikan pertimbangan keputusan masa kini dan penentu arah masa depan.',
  },
  {
    id: 'p4-uraian-2',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Verifikasi Keaslian Dokumen Anakronistis (Bab 9)',
    stimulus:
      'Sebuah dokumen yang diduga berasal dari 1920 memuat istilah lembaga yang baru dibentuk pada 1935. Dokumen itu juga tidak memiliki informasi asal penyimpanan.',
    question:
      'Rancanglah langkah-langkah untuk menguji keaslian dokumen tersebut dan jelaskan mengapa verifikasi penting sebelum dokumen digunakan dalam rekonstruksi sejarah.',
    options: [
      'Langkah pertama yang harus dilakukan adalah langsung menerima isi dokumen tersebut sebagai fakta primer tahun 1920, karena kemunculan istilah lembaga 1935 dapat dianggap sebagai kebetulan istilah saja. Peneliti hanya perlu memperbaiki tahun pada catatan kaki laporan menjadi 1935 tanpa memeriksa bahan fisik dokumen.\n\nVerifikasi dianggap tidak terlalu penting apabila isi dokumen mendukung hipotesis awal peneliti, sehingga dokumen tanpa informasi asal penyimpanan tetap sah dijadikan bukti utama rekonstruksi sejarah.',
      'Pengujian dokumen cukup berhenti pada tahap heuristik dengan menanyakan harga dokumen kepada kolektor yang menyerahkannya, tanpa perlu memeriksa ciri fisik kertas maupun mencocokkan istilah kelembagaan dengan arsip sezaman. Bila kolektor menjamin keasliannya secara lisan, dokumen sudah dianggap lulus uji sejarah.\n\nDengan cara tersebut, proses rekonstruksi sejarah dapat berjalan lebih cepat karena tahap kritik eksternal dan internal dinilai hanya membuang waktu penelitian ketika arsip fisik sudah berada di tangan peneliti.',
      'Untuk menguji dokumen itu, peneliti harus memulai dengan tahap historiografi terlebih dahulu, yakni menyusun narasi sejarah berdasarkan isi surat tahun 1920, lalu menyerahkan pemeriksaan keasliannya kepada pembaca setelah buku diterbitkan. Istilah lembaga tahun 1935 cukup dijelaskan lewat imajinasi historis dalam cerita.\n\nAlasan pendekatan ini dipilih ialah karena verifikasi hanya wajib diterapkan pada sumber lisan wawancara, sedangkan seluruh dokumen tertulis tua otomatis memiliki kredibilitas tinggi dalam penulisan sejarah.',
      'Pengujian keaslian dokumen diawali dengan kritik eksternal terhadap aspek fisik dan asal-usulnya, yakni memeriksa jenis kertas, komposisi tinta, cap, tanda tangan, bentuk huruf, serta melacak riwayat kepemilikan, identitas pembuat, waktu, tempat, dan tujuan pembuatannya. Setelah itu dilakukan kritik internal terhadap isi, pemakaian istilah, konteks zaman, dan kemungkinan anakronisme (seperti munculnya istilah lembaga tahun 1935 pada dokumen bertanggal 1920), lalu membandingkannya secara ketat dengan dokumen arsip lain yang benar-benar sezaman.\n\nTahap verifikasi ini sangat penting sebelum dokumen dipakai dalam rekonstruksi sejarah karena berfungsi sebagai penyaring ilmiah untuk mencegah masuknya dokumen palsu, rekayasa, atau sumber keliru. Apabila keraguan asal penyimpanan dan anakronisme istilah 1935 terbukti menandakan pemalsuan atau penanggalan ulang yang keliru, dokumen tersebut harus ditolak atau dijelaskan keterbatasannya agar hasil rekonstruksi sejarah tetap jujur, akurat, dan dapat dipertanggungjawabkan.',
      'Peneliti cukup melakukan kritik internal dengan menilai kerapian tata bahasa surat tanpa memeriksa kertas, tinta, ataupun ketidaksesuaian tahun berdirinya lembaga. Apabila tulisan pada dokumen tampak rapi dan memakai huruf resmi, dokumen langsung dikategorikan sebagai arsip otentik tahun 1920.\n\nVerifikasi keaslian fisik dan pelacakan asal penyimpanan dianggap tidak memengaruhi mutu rekonstruksi sejarah, sebab fokus utama penelitian hanya pada alur narasi yang mudah dipahami pembaca awam.',
    ],
    correctIndices: [3],
    explanation:
      'Sesuai pedoman jawaban, langkah pengujian meliputi kritik eksternal (kertas, tinta, cap, tanda tangan, bentuk tulisan, asal-usul/penyimpanan), kritik internal (isi, istilah, konteks, anakronisme 1935 vs 1920), serta pembandingan dengan sumber sezaman guna mencegah pemakaian dokumen palsu atau keliru.',
  },
  {
    id: 'p4-uraian-3',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C5',
    topic: 'Kriteria Peristiwa Sejarah Penting (Bab 3)',
    stimulus:
      'Dua kejadian tercatat dalam sejarah daerah: pembangunan bendungan yang mengubah mata pencaharian beberapa desa dan peresmian gedung serbaguna yang digunakan untuk kegiatan warga.',
    question:
      'Nilailah kedua kejadian berdasarkan luas dampak, perubahan yang ditimbulkan, serta maknanya bagi generasi berikutnya. Jelaskan kriteria peristiwa yang layak dianggap penting dalam sejarah.',
    options: [
      'Suatu peristiwa dianggap penting dalam sejarah terutama apabila acara peresmiannya berlangsung meriah, dihadiri pejabat tinggi, dan menghasilkan dokumentasi foto yang bagus. Berdasarkan kriteria seremonial tersebut, peresmian gedung serbaguna jauh lebih bernilai historis dibandingkan pembangunan bendungan karena langsung menghadirkan perayaan massal.\n\nSebaliknya, perubahan mata pencaharian beberapa desa akibat pembangunan bendungan dianggap sebagai dampak teknis ekonomi belaka yang tidak masuk dalam kriteria kajian peristiwa sejarah daerah.',
      'Baik pembangunan bendungan maupun peresmian gedung serbaguna tidak memenuhi kriteria peristiwa sejarah karena keduanya hanya berlangsung di tingkat daerah dan tidak mengubah sistem pemerintahan negara. Dalam ilmu sejarah, hanya peristiwa politik tingkat ibu kota atau perang antarnegara yang layak dicatat sebagai peristiwa penting.\n\nOleh karena itu, sejarawan daerah sebaiknya mengabaikan pembangunan sarana ekonomi desa maupun fasilitas sosial warga, sebab dampak lokal dinilai tidak bermakna bagi generasi berikutnya.',
      'Ditinjau dari luas dampak dan perubahan strukturalnya, pembangunan bendungan berdampak jauh lebih luas dan berjangka panjang karena mengubah ekologi, pola pertanian, serta mata pencaharian beberapa desa sekaligus sehingga menentukan arah kehidupan sosial-ekonomi masyarakat dalam kurun waktu lama. Sementara itu, peresmian gedung serbaguna memiliki dampak yang lebih terbatas pada fasilitas kegiatan warga setempat dan dapat pula penting dalam lingkup sejarah lokal sesuai jangkauan peran sosialnya.\n\nSecara umum, kriteria peristiwa yang layak dianggap penting dalam sejarah ialah kejadian nyata yang memiliki dampak nyata terhadap kehidupan masyarakat (baik lingkup lokal maupun luas), mampu mengubah arah kehidupan sosial, ekonomi, politik, budaya, atau lingkungan, dapat dibuktikan melalui sumber, serta mengandung makna atau pelajaran berharga yang layak dikenang dan dipelajari oleh generasi berikutnya.',
      'Kriteria peristiwa sejarah penting semata-mata ditentukan oleh seberapa besar biaya pembangunan yang dikeluarkan oleh pemerintah setempat, tanpa memandang apakah bangunan tersebut mengubah pola hidup masyarakat atau tidak. Dengan demikian, gedung serbaguna yang memiliki dekorasi mewah otomatis melampaui nilai historis bendungan pengairan desa.\n\nSelain itu, makna bagi generasi berikutnya hanya diukur dari keberadaan prasasti peresmian di dinding gedung, bukan dari perubahan sosial-ekonomi maupun jejak adaptasi mata pencaharian warga.',
      'Peresmian gedung serbaguna lebih layak disebut peristiwa sejarah penting karena langsung dipakai untuk acara hiburan dan pertemuan warga setiap pekan, sehingga menguatkan fungsi rekreatif sejarah secara langsung. Adapun pembangunan bendungan tidak memenuhi syarat peristiwa sejarah karena lebih berkaitan dengan ilmu teknik sipil dan geografi.\n\nDalam menentukan pentingnya suatu peristiwa, sejarawan hanya melihat frekuensi kegiatan warga di suatu bangunan, bukan pada perubahan struktur mata pencaharian maupun keberlanjutan dampak bagi generasi mendatang.',
    ],
    correctIndices: [2],
    explanation:
      'Sesuai pedoman penilaian, peristiwa penting dalam sejarah memiliki dampak nyata, mengubah arah kehidupan sosial/ekonomi/politik/budaya/lingkungan, serta bermakna bagi generasi berikutnya; pembangunan bendungan berdampak lintas desa dan jangka panjang pada mata pencaharian, sementara gedung serbaguna bernilai dalam sejarah lokal sesuai dampak sosialnya.',
  },
];
