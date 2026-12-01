import { TkaQuestion } from '../types/nusaquest';

export const PAKET_3_QUESTIONS: TkaQuestion[] = [
  // =========================================================================
  // A. PILIHAN GANDA (1–27)
  // =========================================================================
  {
    id: 'p3-pg-1',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sejarah Sebagai Ilmu (Bab 2)',
    stimulus:
      'Di sebuah situs museum, siswa menemukan prasasti, foto, dan catatan perjalanan yang merekam kehidupan masyarakat pada masa berbeda. Guru meminta mereka membedakan kejadian masa lampau dari cerita yang disusun berdasarkan bukti tersebut.',
    question: 'Ketika menilai berbagai definisi sejarah, rumusan yang paling tepat menggambarkan sejarah sebagai ilmu adalah ....',
    options: [
      'rangkaian cerita turun-temurun yang diterima masyarakat tanpa perlu diperiksa kembali kebenarannya.',
      'kajian sistematis tentang kehidupan manusia masa lampau dengan metode dan pengujian sumber yang dapat dipertanggungjawabkan.',
      'seluruh kejadian yang berlangsung pada masa kini dan diperkirakan akan menjadi penting pada masa mendatang.',
      'kumpulan legenda yang menjelaskan asal-usul suatu tempat berdasarkan kepercayaan masyarakat setempat.',
      'catatan pribadi seseorang tentang pengalaman hidupnya tanpa keterkaitan dengan kehidupan manusia lain.',
    ],
    correctIndices: [1],
    explanation:
      'Sejarah sebagai ilmu bercirikan kajian sistematis dan empiris atas kehidupan manusia masa lampau menggunakan metode penelitian serta pengujian sumber yang dapat diuji ulang.',
  },
  {
    id: 'p3-pg-2',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sifat Unik Peristiwa Sejarah (Bab 3)',
    stimulus:
      'Sekolah mengadakan pementasan ulang pembacaan naskah Proklamasi. Seorang siswa menyatakan pementasan itu membuktikan bahwa peristiwa Proklamasi dapat terjadi berkali-kali. Guru meminta kelas menilai pernyataan tersebut.',
    question: 'Argumen paling kuat untuk membantah pendapat siswa tersebut berdasarkan sifat unik sejarah adalah ....',
    options: [
      'pementasan ulang memiliki tujuan pendidikan sehingga lebih penting daripada peristiwa aslinya.',
      'setiap peringatan kemerdekaan selalu menghadirkan tokoh dan keadaan yang sama seperti tahun 1945.',
      'peristiwa asli berlangsung sekali dalam konteks ruang, waktu, pelaku, dan keadaan tertentu yang tidak dapat diulang persis.',
      'peristiwa sejarah disebut unik karena selalu menghasilkan dampak yang sama pada setiap generasi.',
      'peristiwa Proklamasi tidak dapat dipelajari kembali karena hanya saksi mata yang boleh membahasnya.',
    ],
    correctIndices: [2],
    explanation:
      'Pementasan ulang hanyalah rekonstruksi atau peringatan; peristiwa aslinya bersifat einmalig (terjadi satu kali) dalam konteks ruang, waktu, pelaku, dan suasana khusus.',
  },
  {
    id: 'p3-pg-3',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sejarah Sebagai Kisah (Bab 2)',
    stimulus:
      'Dalam pameran sejarah daerah, seorang kurator menyusun cerita tentang perpindahan pusat pemerintahan, perubahan mata pencaharian, dan kehidupan warga. Ia menghubungkan temuan arsip dengan kesaksian masyarakat.',
    question: 'Produk kurator yang menyusun kembali peristiwa berdasarkan bukti dan penafsirannya menunjukkan sejarah berkedudukan sebagai ....',
    options: [
      'peristiwa, karena seluruh uraian merupakan kejadian nyata yang berlangsung pada masa lampau.',
      'ilmu, karena kurator sedang menguji hipotesis melalui eksperimen laboratorium.',
      'kisah, karena hasil rekonstruksi disampaikan kembali melalui uraian yang disusun penulis.',
      'mitos, karena semua cerita masa lalu selalu mengandung unsur gaib.',
      'ramalan, karena uraian tersebut bertujuan memastikan kejadian yang akan datang.',
    ],
    correctIndices: [2],
    explanation:
      'Karya/uraian yang disusun kembali oleh penulis atau kurator berdasarkan bukti sumber dan penafsirannya adalah sejarah sebagai kisah.',
  },
  {
    id: 'p3-pg-4',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Subjektivitas & Penafsiran Sejarawan (Bab 3)',
    stimulus:
      'Dua penulis mengkaji peristiwa yang sama. Penulis pertama menonjolkan pengalaman warga, sedangkan penulis kedua menekankan kebijakan pemerintah. Keduanya menggunakan arsip sezaman yang dapat diperiksa.',
    question: 'Penjelasan paling tepat mengenai perbedaan penekanan kedua tulisan tersebut adalah ....',
    options: [
      'fakta sejarah selalu berubah mengikuti keinginan penulis sehingga tidak perlu diuji.',
      'sumber yang sama pasti menghasilkan kesimpulan identik apabila digunakan oleh sejarawan berbeda.',
      'penafsiran, pertanyaan penelitian, dan sudut pandang penulis dapat memengaruhi susunan kisah tanpa membenarkan pemalsuan fakta.',
      'perbedaan penulisan membuktikan bahwa salah satu penulis tidak menggunakan metode sejarah.',
      'subjektivitas berarti penulis bebas menambahkan kejadian yang tidak didukung sumber.',
    ],
    correctIndices: [2],
    explanation:
      'Perbedaan penekanan wajar muncul akibat pertanyaan penelitian, perspektif, dan penafsiran penulis, selama tetap berpijak pada bukti sumber yang jujur.',
  },
  {
    id: 'p3-pg-5',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Perubahan dan Keberlanjutan (Bab 4)',
    stimulus:
      'Data desa menunjukkan bahwa sejak 1970 warga menggunakan perahu layar, kemudian beralih ke perahu motor. Tradisi musyawarah nelayan tetap dilakukan hingga sekarang meskipun alat tangkap berubah.',
    question: 'Simpulan yang paling tepat untuk menjelaskan perubahan dan keberlanjutan dalam data tersebut adalah ....',
    options: [
      'perubahan teknologi menghapus seluruh kebiasaan lama secara otomatis.',
      'keberlanjutan hanya terjadi apabila masyarakat menolak semua bentuk pembaruan.',
      'perubahan dan keberlanjutan dapat berlangsung bersamaan karena unsur kehidupan masyarakat berkembang dengan kecepatan berbeda.',
      'tradisi yang bertahan menunjukkan masyarakat tidak mengalami perubahan sejarah.',
      'perubahan hanya dipengaruhi teknologi dan tidak berkaitan dengan pilihan sosial masyarakat.',
    ],
    correctIndices: [2],
    explanation:
      'Unsur teknologi dalam masyarakat dapat berubah cepat, sementara nilai atau institusi sosial seperti musyawarah tetap bertahan sehingga perubahan dan keberlanjutan hadir bersamaan.',
  },
  {
    id: 'p3-pg-6',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Hubungan Kausalitas Perubahan Kota (Bab 4)',
    stimulus:
      'Sebuah penelitian mencatat bahwa kota dagang tumbuh setelah jalur kereta dibuka. Jumlah pedagang meningkat, pasar meluas, dan muncul permukiman baru di sekitar stasiun.',
    question: 'Hubungan antarketerangan yang paling tepat untuk menjelaskan proses perubahan kota tersebut adalah ....',
    options: [
      'perkembangan kota berlangsung tanpa sebab karena perubahan merupakan sifat alami waktu.',
      'pembukaan jalur kereta menjadi salah satu faktor yang mendorong perubahan kegiatan ekonomi dan pola permukiman.',
      'pertumbuhan penduduk merupakan satu-satunya penyebab yang tidak dipengaruhi keadaan lain.',
      'munculnya permukiman baru membuktikan bahwa seluruh penduduk bekerja sebagai pegawai kereta.',
      'perubahan kota hanya dapat dijelaskan melalui urutan tanggal tanpa menghubungkan faktor penyebab.',
    ],
    correctIndices: [1],
    explanation:
      'Dalam prinsip kausalitas multikausal, pembukaan jalur kereta berperan sebagai faktor pendorong perubahan ekonomi perdagangan dan pola permukiman kota.',
  },
  {
    id: 'p3-pg-7',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Sinkronik (Bab 5)',
    stimulus:
      'Kelompok siswa mengkaji perubahan kehidupan masyarakat pada masa pendudukan Jepang tahun 1942–1945. Mereka mencatat kebijakan ekonomi, organisasi sosial, pendidikan, dan mobilisasi tenaga kerja yang berlangsung pada kurun tersebut.',
    question: 'Pendekatan yang paling tepat untuk mengkaji beragam aspek dalam kurun waktu terbatas itu adalah ....',
    options: [
      'diakronik, karena menelusuri perubahan dari abad ke abad secara memanjang.',
      'kronologis, karena hanya menyusun tanggal kejadian dari awal hingga akhir.',
      'sinkronik, karena membahas berbagai aspek kehidupan yang berlangsung bersamaan dalam satu kurun waktu.',
      'periodisasi, karena membagi seluruh sejarah dunia menjadi masa-masa yang sama.',
      'genealogi, karena menelusuri hubungan keturunan tokoh-tokoh yang terlibat.',
    ],
    correctIndices: [2],
    explanation:
      'Sinkronik mengkaji keterkaitan beragam aspek (ekonomi, sosial, pendidikan, tenaga kerja) yang terjadi bersamaan dalam kurun waktu yang relatif terbatas.',
  },
  {
    id: 'p3-pg-8',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Diakronik Lintas Periode (Bab 5)',
    stimulus:
      'Peneliti menyusun kajian tentang perkembangan pendidikan di Indonesia dari masa kolonial, awal kemerdekaan, Orde Baru, hingga Reformasi. Ia membandingkan kebijakan dan akses pendidikan pada setiap periode.',
    question: 'Karakter pendekatan yang paling sesuai dengan rancangan penelitian tersebut adalah ....',
    options: [
      'sinkronik, karena memotret satu keadaan tanpa memperhatikan perubahan waktu.',
      'diakronik, karena menelusuri perkembangan suatu tema dari periode ke periode berikutnya.',
      'geografis, karena hanya menjelaskan letak sekolah pada peta.',
      'tipologis, karena mengelompokkan benda berdasarkan bentuk fisiknya.',
      'mitologis, karena menghubungkan kebijakan pendidikan dengan cerita gaib.',
    ],
    correctIndices: [1],
    explanation:
      'Menelusuri perkembangan tema pendidikan dari masa kolonial hingga Reformasi merupakan kajian memanjang dalam waktu (diakronik).',
  },
  {
    id: 'p3-pg-9',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Prinsip Kronologi (Bab 5)',
    stimulus:
      'Siswa membuat garis waktu peristiwa sekitar kemerdekaan: Jepang menyerah pada 15 Agustus 1945, peristiwa Rengasdengklok berlangsung 16 Agustus, dan Proklamasi dibacakan 17 Agustus 1945.',
    question: 'Prinsip penyusunan yang digunakan siswa agar hubungan urutan waktu dapat dipahami secara tepat disebut ....',
    options: [
      'periodisasi, yaitu pembagian sejarah ke dalam babak berdasarkan ciri tertentu.',
      'kronologi, yaitu penataan kejadian menurut urutan waktu terjadinya.',
      'sinkronik, yaitu pengkajian berbagai aspek dalam satu masa.',
      'interpretasi, yaitu penafsiran makna sumber sejarah yang telah diuji.',
      'historiografi, yaitu penulisan hasil penelitian menjadi karya sejarah.',
    ],
    correctIndices: [1],
    explanation:
      'Kronologi menata kejadian menurut urutan waktu terjadinya secara runtut (15 -> 16 -> 17 Agustus 1945) untuk menjaga ketepatan alur sebab-akibat.',
  },
  {
    id: 'p3-pg-10',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Konsep Periodisasi (Bab 5)',
    stimulus:
      'Sebuah buku membagi sejarah Indonesia menjadi masa kerajaan Hindu-Buddha, kerajaan Islam, kolonialisme, dan kemerdekaan. Pembagian tersebut digunakan untuk memudahkan pembelajaran berdasarkan ciri dominan setiap masa.',
    question: 'Penilaian paling tepat terhadap cara pembagian waktu dalam buku tersebut adalah ....',
    options: [
      'kronologi, sebab seluruh peristiwa ditulis berdasarkan jam terjadinya.',
      'periodisasi, sebab rentang sejarah dibagi menjadi babak-babak berdasarkan karakteristik tertentu.',
      'heuristik, sebab penulis sedang mengumpulkan sumber dari berbagai masa.',
      'kausalitas, sebab pembagian masa selalu menunjukkan satu sebab tunggal.',
      'sinkronik, sebab semua masa dianggap berlangsung pada waktu yang sama.',
    ],
    correctIndices: [1],
    explanation:
      'Pembagian rentang waktu panjang menjadi babak-babak berdasarkan ciri dominan atau kriteria tertentu disebut periodisasi.',
  },
  {
    id: 'p3-pg-11',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Fungsi Edukatif dan Inspiratif (Bab 7)',
    stimulus:
      'Seorang guru meminta siswa menilai kegunaan sejarah. Kelompok pertama menggunakan pengalaman wabah masa lalu untuk memahami kebijakan kesehatan, sedangkan kelompok kedua membaca biografi tokoh untuk memperoleh semangat.',
    question: 'Pasangan fungsi sejarah yang tepat untuk kedua kegiatan tersebut secara berurutan adalah ....',
    options: [
      'rekreatif dan instruktif.',
      'edukatif dan inspiratif.',
      'inspiratif dan rekreatif.',
      'instruktif dan edukatif.',
      'aspiratif dan rekreatif.',
    ],
    correctIndices: [1],
    explanation:
      'Mengambil pelajaran/kebijaksanaan dari pengalaman masa lalu mencerminkan fungsi edukatif, sedangkan menumbuhkan semangat dan keteladanan adalah fungsi inspiratif.',
  },
  {
    id: 'p3-pg-12',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kegunaan Rekreatif Sejarah (Bab 7)',
    stimulus:
      'Seorang siswa membaca kisah pelayaran kuno dan merasa seolah-olah ikut mengarungi lautan, mengenal pelabuhan asing, serta menikmati pengalaman masa lampau tanpa meninggalkan rumah.',
    question: 'Kegunaan sejarah yang paling dominan dirasakan siswa tersebut adalah ....',
    options: [
      'edukatif, karena memperoleh pedoman moral untuk bertindak.',
      'instruktif, karena sejarah digunakan untuk menguasai keterampilan teknis.',
      'rekreatif, karena kisah masa lalu memberi kesenangan dan kepuasan batin.',
      'inspiratif, karena pembaca terdorong meniru keberanian tokoh.',
      'politis, karena sejarah digunakan untuk memenangkan persaingan kekuasaan.',
    ],
    correctIndices: [2],
    explanation:
      'Sensasi menikmati perjalanan ke masa lampau dan memperoleh kepuasan batin dari kisah sejarah adalah fungsi rekreatif.',
  },
  {
    id: 'p3-pg-13',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Heuristik (Bab 9)',
    stimulus:
      'Nadia mulai meneliti sejarah pasar tradisional. Ia mengunjungi perpustakaan, menghubungi narasumber, mencari foto lama, dan mencatat arsip pemerintah yang relevan sebelum memeriksa keasliannya.',
    question: 'Tahap penelitian sejarah yang sedang dilakukan Nadia adalah ....',
    options: [
      'interpretasi, karena menghubungkan fakta yang telah diuji.',
      'historiografi, karena menyusun hasil penelitian menjadi tulisan.',
      'verifikasi, karena menguji keaslian dan kredibilitas sumber.',
      'heuristik, karena mencari dan mengumpulkan sumber sejarah.',
      'periodisasi, karena membagi masa penelitian menjadi beberapa babak.',
    ],
    correctIndices: [3],
    explanation:
      'Kegiatan menghimpun arsip, foto lama, dan narasumber sebelum melakukan verifikasi merupakan tahap heuristik.',
  },
  {
    id: 'p3-pg-14',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kritik Eksternal (Bab 9)',
    stimulus:
      'Peneliti menemukan surat yang diklaim ditulis pada 1947. Ia memeriksa jenis kertas, tinta, cap, bentuk huruf, serta membandingkan ciri fisiknya dengan dokumen sezaman.',
    question: 'Kegiatan peneliti tersebut terutama merupakan kritik ....',
    options: [
      'internal, karena menilai maksud dan kredibilitas isi surat.',
      'eksternal, karena menguji keaslian dan karakter fisik sumber.',
      'interpretasi, karena menafsirkan hubungan sebab-akibat.',
      'historiografi, karena menyusun narasi akhir penelitian.',
      'heuristik, karena mengumpulkan sumber dari berbagai tempat.',
    ],
    correctIndices: [1],
    explanation:
      'Pemeriksaan material fisik (kertas, tinta, cap, bentuk huruf) untuk menguji keaslian/autentisitas dokumen adalah kritik eksternal.',
  },
  {
    id: 'p3-pg-15',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kritik Internal (Bab 9)',
    stimulus:
      'Setelah dokumen dinyatakan asli, peneliti memeriksa apakah penulis surat benar-benar menyaksikan kejadian, apakah keterangannya konsisten, dan apakah isi surat sesuai dengan sumber lain.',
    question: 'Fokus pemeriksaan tersebut paling tepat disebut kritik ....',
    options: [
      'eksternal, karena menilai bahan dan bentuk dokumen.',
      'internal, karena menilai kredibilitas isi dan kesaksian sumber.',
      'arkeologis, karena menggali benda dari lapisan tanah.',
      'heuristik, karena mencari dokumen tambahan.',
      'periodisasi, karena menetapkan batas awal dan akhir masa.',
    ],
    correctIndices: [1],
    explanation:
      'Setelah keaslian fisik teruji, menilai kesaksian penulis, konsistensi isi, dan kecocokan dengan sumber lain adalah kritik internal.',
  },
  {
    id: 'p3-pg-16',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Perbandingan Kritis Antarsumber (Bab 9)',
    stimulus:
      'Arsip pemerintah menyebut sebuah demonstrasi sebagai kerusuhan. Surat harian seorang peserta menggambarkannya sebagai aksi menuntut perubahan. Peneliti membandingkan keduanya dengan laporan surat kabar sezaman.',
    question: 'Tindakan paling tepat sebelum menyimpulkan penyebab perbedaan keterangan adalah ....',
    options: [
      'memilih arsip pemerintah karena dokumen resmi selalu benar.',
      'memilih surat harian karena kesaksian pribadi tidak mungkin bias.',
      'membandingkan asal, konteks, kepentingan, dan kredibilitas setiap sumber secara kritis.',
      'menggabungkan semua keterangan tanpa memeriksa pertentangannya.',
      'menghapus sumber yang tidak sesuai dengan dugaan awal penelitian.',
    ],
    correctIndices: [2],
    explanation:
      'Sejarawan mengendalikan bias dengan memeriksa asal-usul, konteks kepentingan pembuat dokumen, dan membandingkan kredibilitas tiap sumber secara kritis.',
  },
  {
    id: 'p3-pg-17',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sumber Primer Lisan & Catatan Pelaku (Bab 8)',
    stimulus:
      'Seorang mantan perawat yang bertugas saat bencana tahun 2004 diwawancarai peneliti. Ia menceritakan tindakan evakuasi yang dilakukannya dan menunjukkan catatan pribadi dari hari kejadian.',
    question: 'Berdasarkan kedekatan dengan peristiwa, wawancara dan catatan tersebut paling tepat digolongkan sebagai sumber ....',
    options: [
      'primer, karena berasal dari pelaku yang mengalami peristiwa secara langsung.',
      'sekunder, karena seluruh sumber lisan disusun setelah kejadian.',
      'tersier, karena narasumber merangkum banyak buku sejarah.',
      'fiktif, karena ingatan manusia tidak dapat menjadi sumber sejarah.',
      'artefaktual, karena semua catatan pribadi termasuk benda purbakala.',
    ],
    correctIndices: [0],
    explanation:
      'Baik catatan hari kejadian maupun wawancara langsung dengan pelaku yang mengalami peristiwa secara langsung termasuk sumber primer.',
  },
  {
    id: 'p3-pg-18',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kategori Sumber Sekunder (Bab 8)',
    stimulus:
      'Sebuah tim mengkaji bencana letusan gunung pada abad XIX. Mereka menggunakan buku yang ditulis peneliti masa kini berdasarkan arsip, laporan saksi, dan penelitian terdahulu.',
    question: 'Buku tersebut paling tepat dikategorikan sebagai sumber sekunder karena ....',
    options: [
      'penulisnya merupakan pelaku langsung yang mengalami letusan.',
      'buku itu merupakan benda peninggalan yang ditemukan di lokasi bencana.',
      'isinya disusun melalui pengolahan dan penafsiran terhadap sumber-sumber lain.',
      'setiap buku yang dicetak setelah peristiwa otomatis menjadi sumber primer.',
      'buku tersebut tidak memuat informasi yang dapat diuji.',
    ],
    correctIndices: [2],
    explanation:
      'Karya yang ditulis oleh pihak yang tidak menyaksikan peristiwa langsung dengan mengolah dan menafsirkan sumber lain tergolong sumber sekunder.',
  },
  {
    id: 'p3-pg-19',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Evaluasi Keberagaman Sumber (Bab 8–9)',
    stimulus:
      'Dalam penelitian sejarah, sumber berupa foto, bangunan, surat, dan wawancara digunakan bersama. Peneliti menilai setiap sumber sesuai asal, bentuk, dan informasi yang dikandungnya.',
    question: 'Kesimpulan metodologis yang paling dapat dipertanggungjawabkan adalah ....',
    options: [
      'semua sumber memiliki tingkat keandalan sama sehingga tidak perlu dikritik.',
      'sumber benda selalu lebih benar daripada sumber tertulis.',
      'jenis sumber berbeda dapat saling melengkapi, tetapi tetap harus diuji dan dibandingkan.',
      'wawancara harus ditolak karena tidak berbentuk dokumen resmi.',
      'semakin banyak sumber, semakin tidak diperlukan interpretasi.',
    ],
    correctIndices: [2],
    explanation:
      'Berbagai jenis sumber (tertulis, lisan, benda, visual) saling melengkapi dalam merekonstruksi masa lalu, namun masing-masing tetap wajib melalui kritik dan perbandingan.',
  },
  {
    id: 'p3-pg-20',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Interpretasi & Sintesis (Bab 9)',
    stimulus:
      'Peneliti telah menguji keaslian dokumen dan kredibilitas isinya. Ia kemudian menghubungkan data harga, kebijakan pajak, dan kesaksian pedagang untuk menjelaskan kemunduran sebuah pelabuhan.',
    question: 'Tahap yang sedang dilakukan peneliti tersebut adalah ....',
    options: ['heuristik.', 'kritik eksternal.', 'interpretasi.', 'historiografi.', 'periodisasi.'],
    correctIndices: [2],
    explanation:
      'Menghubungkan beragam fakta yang telah lolos verifikasi guna membangun penjelasan sebab-akibat adalah kegiatan sintesis dalam tahap interpretasi.',
  },
  {
    id: 'p3-pg-21',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Historiografi (Bab 9)',
    stimulus:
      'Setelah menyelesaikan analisis, peneliti menyusun hasil kajian menjadi tulisan dengan pendahuluan, pembahasan, bukti, dan kesimpulan. Ia mencantumkan sumber agar pembaca dapat menelusuri dasar argumennya.',
    question: 'Tahap akhir metode sejarah yang ditunjukkan kegiatan tersebut adalah ....',
    options: ['heuristik.', 'verifikasi.', 'interpretasi.', 'historiografi.', 'kronologi.'],
    correctIndices: [3],
    explanation:
      'Menuliskan hasil analisis dan sintesis menjadi karya sejarah terstruktur beserta rujukan sumber merupakan tahap historiografi.',
  },
  {
    id: 'p3-pg-22',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Sifat Multidimensional (Bab 6)',
    stimulus:
      'Sebuah penelitian tentang perdagangan rempah memakai konsep ekonomi untuk membaca harga, sosiologi untuk melihat hubungan pedagang, dan geografi untuk memahami jalur pelayaran.',
    question: 'Rancangan penelitian tersebut mencerminkan sifat multidimensional karena ....',
    options: [
      'seluruh pembahasan hanya berpusat pada satu tokoh besar.',
      'penelitian memadukan sudut pandang beberapa disiplin untuk menjelaskan peristiwa secara lebih utuh.',
      'penelitian menghindari penggunaan sumber sejarah yang berbeda jenis.',
      'peneliti menyusun kejadian tanpa mempertimbangkan konteks sosial.',
      'penulisan sejarah harus mengikuti satu ilmu bantu saja.',
    ],
    correctIndices: [1],
    explanation:
      'Pendekatan multidimensional memadukan konsep berbagai disiplin ilmu sosial guna menjelaskan dimensi ekonomi, sosial, ruang, maupun budaya suatu peristiwa.',
  },
  {
    id: 'p3-pg-23',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Fungsi Unsur Religio-Magis (Bab 10)',
    stimulus:
      'Naskah babad menggambarkan seorang raja memperoleh wahyu, memiliki kesaktian, dan mendapat restu kekuatan gaib. Kisah tersebut ditulis untuk memperkuat kedudukan penguasa dalam pandangan masyarakat.',
    question: 'Fungsi unsur religio-magis dalam historiografi tradisional pada contoh tersebut adalah ....',
    options: [
      'menguji kebenaran dokumen melalui kritik eksternal.',
      'memperkuat legitimasi dan kewibawaan raja melalui gambaran kesaktian atau restu gaib.',
      'menampilkan kehidupan rakyat kecil sebagai pusat pembahasan.',
      'membuktikan bahwa penulis memakai pendekatan statistik modern.',
      'menjelaskan perubahan ekonomi dengan data kuantitatif.',
    ],
    correctIndices: [1],
    explanation:
      'Historiografi tradisional memakai mitos dan unsur religio-magis untuk melegitimasi takhta serta kewibawaan raja di hadapan rakyatnya.',
  },
  {
    id: 'p3-pg-24',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Nasional (Bab 10)',
    stimulus:
      'Sebuah artikel tentang perlawanan rakyat di Sulawesi menampilkan tokoh lokal sebagai pejuang, membahas kepentingan masyarakat, dan mengkritisi kebijakan kolonial berdasarkan arsip serta sumber lokal.',
    question: 'Jenis historiografi yang paling sesuai dengan sudut pandang artikel tersebut adalah ....',
    options: [
      'tradisional, karena berpusat pada silsilah dan kesaktian raja.',
      'kolonial, karena menonjolkan kepentingan pemerintah penjajah.',
      'nasional, karena memakai sudut pandang bangsa Indonesia dan menekankan perjuangan melawan kolonialisme.',
      'istana, karena seluruh uraian hanya membahas kehidupan keluarga penguasa.',
      'kronik, karena hanya mencatat tanggal tanpa penafsiran.',
    ],
    correctIndices: [2],
    explanation:
      'Penempatan tokoh lokal sebagai pejuang yang menentang kolonialisme merupakan ciri utama sudut pandang Indonesiasentris dalam historiografi nasional.',
  },
  {
    id: 'p3-pg-25',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kecenderungan Historiografi Kolonial (Bab 10)',
    stimulus:
      'Laporan pemerintah kolonial menyebut pembangunan perkebunan sebagai kemajuan, sementara penduduk lokal hanya digambarkan sebagai tenaga kerja. Kepentingan ekonomi dan pengalaman masyarakat setempat tidak dibahas.',
    question: 'Penilaian paling tepat terhadap kecenderungan historiografi dalam laporan tersebut adalah ....',
    options: [
      'Indonesiasentris, karena rakyat lokal menjadi pusat penjelasan.',
      'kolonial, karena sudut pandangnya berpusat pada kepentingan dan aktivitas penjajah.',
      'modern, karena selalu mengutamakan pengalaman kelompok marginal.',
      'tradisional, karena menggunakan unsur kesaktian raja.',
      'lokal, karena semua sumber lokal digunakan secara seimbang.',
    ],
    correctIndices: [1],
    explanation:
      'Laporan tersebut berorientasi kolonial (Belandasentris) karena memusatkan cerita pada pencapaian pemerintah kolonial dan meminggirkan pengalaman rakyat setempat.',
  },
  {
    id: 'p3-pg-26',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Perbaikan Menuju Historiografi Modern (Bab 10)',
    stimulus:
      'Dua buku membahas pembangunan jalur kereta. Buku pertama hanya menguraikan keputusan gubernur jenderal, sedangkan buku kedua membahas buruh, petani, pedagang, dan perubahan kehidupan desa.',
    question: 'Perbaikan paling tepat agar buku pertama lebih mencerminkan historiografi Indonesia modern adalah ....',
    options: [
      'menghapus seluruh pembahasan kebijakan dan menggantinya dengan legenda.',
      'menambahkan pengalaman berbagai kelompok masyarakat serta menguji sumber dari beragam sudut pandang.',
      'membatasi sumber pada pidato pejabat kolonial.',
      'memusatkan uraian pada silsilah keluarga gubernur jenderal.',
      'menghindari analisis sosial agar tulisan lebih singkat.',
    ],
    correctIndices: [1],
    explanation:
      'Historiografi Indonesia modern ditandai oleh keterlibatan perspektif masyarakat luas (buruh, petani, warga biasa), keberagaman sumber kritis, dan analisis multidimensional.',
  },
  {
    id: 'p3-pg-27',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Prinsip Mutu Karya Sejarah (Bab 3 & 9)',
    stimulus:
      'Peneliti menulis sejarah sebuah kota dengan menggabungkan arsip, wawancara, peta, dan data ekonomi. Ia membandingkan informasi yang berbeda serta menjelaskan keterbatasan bukti.',
    question: 'Prinsip penulisan yang paling tepat untuk menjaga mutu karya sejarah tersebut adalah ....',
    options: [
      'menyembunyikan sumber yang bertentangan agar cerita tampak konsisten.',
      'membedakan fakta, tafsiran, dan dugaan serta menyajikan dasar bukti secara transparan.',
      'memilih satu sumber yang paling menarik tanpa pemeriksaan silang.',
      'menambahkan dialog rekaan agar semua bagian cerita terasa dramatis.',
      'menghindari catatan rujukan agar pembaca fokus pada alur.',
    ],
    correctIndices: [1],
    explanation:
      'Karya sejarah yang ilmiah memisahkan fakta teruji dari tafsiran, membuka dasar bukti secara transparan, serta jujur terhadap keterbatasan sumber.',
  },

  // =========================================================================
  // B. PILIHAN GANDA KOMPLEKS (1–5)
  // =========================================================================
  {
    id: 'p3-pgk-1',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Pengertian Sejarah Menurut Para Ahli (Bab 1)',
    stimulus:
      'Panitia museum membuat panel tentang pengertian sejarah dari beberapa pemikir. Siswa diminta menilai kesesuaian gagasan dengan pandangan tokoh yang disebutkan.',
    question: 'Pilih semua pernyataan yang tepat mengenai pengertian sejarah menurut para ahli.',
    options: [
      'Ibnu Khaldun menghubungkan sejarah dengan kehidupan manusia dan perubahan masyarakat.',
      'Herodotus dikenal melalui penyelidikan tentang tindakan dan pengalaman manusia pada masa lampau.',
      'R.G. Collingwood menekankan penyelidikan terhadap tindakan manusia pada masa lampau.',
      'Kuntowijoyo menyatakan bahwa sejarah sepenuhnya berupa ramalan tentang masa depan.',
      'Nugroho Notosusanto membatasi sejarah hanya pada mitos asal-usul kerajaan.',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Ibnu Khaldun, Herodotus, dan R.G. Collingwood menekankan kajian manusia masa lampau berbasis penyelidikan bukti; sebaliknya Kuntowijoyo dan Nugroho Notosusanto tidak membatasi sejarah pada ramalan atau mitos.',
  },
  {
    id: 'p3-pgk-2',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Diakronik dan Sinkronik (Bab 5)',
    stimulus:
      'Dua kelompok meneliti kota pelabuhan. Kelompok pertama mengikuti perubahan fungsi pelabuhan selama beberapa abad. Kelompok kedua mengkaji struktur sosial, ekonomi, dan budaya pada tahun 1920.',
    question: 'Pilih semua pernyataan yang benar mengenai pendekatan diakronik dan sinkronik.',
    options: [
      'Diakronik menelusuri perkembangan peristiwa dalam rentang waktu.',
      'Sinkronik mengkaji berbagai aspek secara meluas dalam kurun waktu terbatas.',
      'Diakronik mengabaikan urutan waktu dan hanya memotret satu keadaan.',
      'Sinkronik dapat membantu menjelaskan struktur masyarakat pada masa tertentu.',
      'Sinkronik selalu membagi sejarah menjadi babak berdasarkan pergantian pemerintahan.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Diakronik menelusuri proses perubahan lintas waktu, sedangkan sinkronik memotret struktur masyarakat dan beragam aspek dalam kurun waktu terbatas.',
  },
  {
    id: 'p3-pgk-3',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Dasar Periodisasi Sejarah (Bab 5)',
    stimulus:
      'Dalam menyusun periodisasi, satu peneliti menggunakan perubahan sistem pemerintahan. Peneliti lain menggunakan perubahan ekonomi, hubungan dagang, dan pengaruh budaya luar.',
    question: 'Pilih semua pernyataan yang tepat mengenai dasar periodisasi.',
    options: [
      'Aspek politik dapat digunakan sebagai dasar pembabakan sejarah.',
      'Perubahan ekonomi dapat menjadi dasar untuk membedakan periode.',
      'Semua sejarawan wajib menggunakan pembabakan yang sama.',
      'Pengaruh hubungan dengan bangsa lain dapat dipertimbangkan dalam periodisasi.',
      'Periodisasi hanya dapat disusun berdasarkan pergantian raja.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Periodisasi dapat dibangun atas kriteria politik, ekonomi, maupun pengaruh budaya/hubungan dengan bangsa lain sesuai fokus penelitian sejarawan.',
  },
  {
    id: 'p3-pgk-4',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Kritik Sumber Sejarah (Bab 9)',
    stimulus:
      'Seorang peneliti menguji dokumen dengan memeriksa bahan kertas, tinta, cap, isi, kesaksian penulis, dan kesesuaian keterangan dengan sumber sezaman.',
    question: 'Pilih semua pernyataan yang tepat mengenai kritik sumber.',
    options: [
      'Kritik eksternal membantu menilai keaslian fisik sumber.',
      'Kritik internal menilai kredibilitas isi dan kesaksian sumber.',
      'Kritik sumber bertujuan menyesuaikan isi dokumen dengan dugaan peneliti.',
      'Perbandingan antarsumber dapat membantu menguji keterangan.',
      'Sumber yang bertentangan harus langsung dihapus tanpa pemeriksaan.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Kritik eksternal menilai autentisitas fisik, kritik internal menguji kredibilitas kesaksian, dan perbandingan antarsumber menguatkan hasil verifikasi.',
  },
  {
    id: 'p3-pgk-5',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Ciri Historiografi Modern (Bab 10)',
    stimulus:
      'Kajian tentang gerakan petani memakai arsip kolonial, surat pribadi, wawancara warga, data ekonomi, dan konsep sosiologi. Penulis juga membahas pengalaman kelompok yang jarang muncul dalam buku lama.',
    question: 'Pilih semua pernyataan yang sesuai dengan ciri historiografi modern.',
    options: [
      'Memakai pendekatan multidimensional dari beberapa ilmu sosial.',
      'Menguji sumber secara kritis dan membandingkan sudut pandang.',
      'Selalu berpusat pada raja dan kehidupan istana.',
      'Memperhatikan peran masyarakat luas, termasuk kelompok kecil.',
      'Menjelaskan peristiwa terutama melalui kekuatan gaib.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Historiografi modern memadukan pendekatan multidimensional ilmu sosial, menguji sumber secara kritis, serta mengangkat peran masyarakat luas.',
  },

  // =========================================================================
  // C. BENAR-SALAH MULTI-PERNYATAAN (1–5)
  // =========================================================================
  {
    id: 'p3-bs-1',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Kegunaan & Metode Sejarah (Bab 7 & 9)',
    stimulus:
      'Pembelajaran sejarah membantu masyarakat memahami perubahan dan kesinambungan kehidupan. Fungsi sejarah juga dapat terlihat ketika pembaca memperoleh kesenangan dari kisah masa lampau.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Sejarah dapat digunakan untuk membandingkan keadaan masa kini dengan masa lampau.',
        isTrue: true,
      },
      {
        text: 'Membaca kisah masa lalu dapat memenuhi rasa ingin tahu dan memberi kepuasan batin.',
        isTrue: true,
      },
      {
        text: 'Heuristik dan historiografi merupakan dua fungsi sejarah menurut C.P. Hill.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar (fungsi rekreatif). 3. Salah (heuristik dan historiografi adalah langkah metode penelitian sejarah, bukan fungsi sejarah).',
  },
  {
    id: 'p3-bs-2',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Sifat Unik & Kausalitas (Bab 3–4)',
    stimulus:
      'Peringatan peristiwa kemerdekaan dilakukan setiap tahun. Namun, peringatan tersebut berlangsung dalam konteks sosial dan waktu yang berbeda dari peristiwa aslinya.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Peringatan tahunan membuat peristiwa Proklamasi terjadi kembali secara persis.',
        isTrue: false,
      },
      {
        text: 'Peristiwa sejarah berkaitan dengan ruang, waktu, pelaku, dan keadaan tertentu.',
        isTrue: true,
      },
      {
        text: 'Peristiwa sejarah dapat dijelaskan dengan menelusuri hubungan sebab dan akibat.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Salah (peristiwa sejarah bersifat einmalig/unik). 2. Benar. 3. Benar (kausalitas).',
  },
  {
    id: 'p3-bs-3',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Subjektivitas dan Batas Penafsiran (Bab 3)',
    stimulus:
      'Dua sejarawan menulis peristiwa yang sama dengan penekanan berbeda. Keduanya menggunakan sumber yang dapat diperiksa, tetapi memiliki pertanyaan penelitian dan latar belakang berbeda.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Sudut pandang penulis dapat memengaruhi penafsiran terhadap fakta sejarah.',
        isTrue: true,
      },
      {
        text: 'Subjektivitas memberi kebebasan kepada sejarawan untuk menciptakan fakta tanpa bukti.',
        isTrue: false,
      },
      {
        text: 'Perbedaan penafsiran perlu dinilai berdasarkan sumber dan argumentasi yang digunakan.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Benar. 2. Salah (subjektivitas tidak pernah membenarkan pemalsuan atau pengadaan fakta fiktif tanpa sumber). 3. Benar.',
  },
  {
    id: 'p3-bs-4',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Kolonial (Bab 10)',
    stimulus:
      'Sebuah laporan kolonial lebih banyak membahas kebijakan pejabat Eropa dan menggambarkan penduduk lokal sebagai objek pemerintahan.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi kolonial cenderung menggunakan sudut pandang penguasa kolonial.',
        isTrue: true,
      },
      {
        text: 'Historiografi kolonial selalu menjadikan pengalaman rakyat pribumi sebagai pusat pembahasan.',
        isTrue: false,
      },
      {
        text: 'Kepentingan penguasa dapat memengaruhi pemilihan dan penekanan informasi dalam tulisan.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Benar. 2. Salah (historiografi kolonial berpusat pada bangsa Eropa/penjajah, bukan rakyat pribumi). 3. Benar.',
  },
  {
    id: 'p3-bs-5',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Modern (Bab 10)',
    stimulus:
      'Penelitian sejarah modern menggabungkan arsip, wawancara, dan data sosial ekonomi. Peneliti mengkaji petani, buruh, perempuan, serta kelompok masyarakat lainnya.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi modern dapat memperluas perhatian pada kelompok yang kurang terwakili.',
        isTrue: true,
      },
      {
        text: 'Pendekatan multidimensional memanfaatkan konsep dari beberapa disiplin ilmu.',
        isTrue: true,
      },
      {
        text: 'Historiografi modern harus menjelaskan peristiwa melalui kesaktian raja.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar. 3. Salah (penjelasan melalui kesaktian raja merupakan ciri historiografi tradisional).',
  },

  // =========================================================================
  // D. PILIHAN GANDA ANALITIS (Konversi Uraian 1–3 dengan Pilihan >= 1 Paragraf)
  // =========================================================================
  {
    id: 'p3-uraian-1',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Analisis Perubahan, Keberlanjutan & Manfaat Sejarah (Bab 4 & 7)',
    stimulus:
      'Sebuah kota mengalami perubahan besar setelah jalur perdagangan baru dibuka. Kegiatan ekonomi tumbuh, penduduk bertambah, tetapi tradisi musyawarah kampung tetap dipertahankan.',
    question:
      'Analisislah perubahan dan keberlanjutan dalam kasus tersebut. Jelaskan hubungan faktor penyebab, dampak, dan manfaat pemahaman sejarah bagi keputusan masyarakat saat ini.',
    options: [
      'Dalam kasus kota tersebut, pembukaan jalur perdagangan baru tidak menimbulkan perubahan sejarah yang berarti karena warga masih mempertahankan tradisi musyawarah kampung. Selama sebuah kebiasaan sosial lama masih dijalankan masyarakat, pertumbuhan ekonomi maupun pertambahan jumlah penduduk hanya dianggap sebagai gejala demografi sesaat tanpa keterkaitan kausal dengan dinamika sejarah kota.\n\nAkibatnya, pemahaman sejarah bagi keputusan masyarakat saat ini berfungsi hanya untuk menjaga agar kota menolak inovasi infrastruktur baru supaya struktur sosial tradisional tidak tergeser oleh kegiatan perdagangan.',
      'Kasus kota tersebut memperlihatkan gejala keterputusan total antara masa lalu dan masa kini, sebab terbukanya jalur perdagangan otomatis memutus akar budaya warga yang beralih ke kehidupan modern. Pertumbuhan ekonomi dan lonjakan penduduk merupakan satu-satunya realitas historis yang perlu dikaji, sedangkan tradisi musyawarah kampung dianggap sekadar seremoni tanpa nilai keberlanjutan.\n\nOleh karena itu, pengambil keputusan di kota tersebut tidak memerlukan pemahaman sejarah lokal dalam merencanakan pembangunan masa kini, cukup menyalin kebijakan kota perdagangan lain tanpa menyesuaikan dengan nilai sosial warganya.',
      'Kasus tersebut menunjukkan hadirnya perubahan dan keberlanjutan secara bersamaan: unsur perubahan tampak pada pertumbuhan kegiatan ekonomi serta pertambahan jumlah penduduk, sedangkan unsur keberlanjutan tercermin dari bertahannya tradisi musyawarah kampung sebagai pengikat sosial warga. Secara kausal, pembukaan jalur perdagangan baru menjadi pemicu meningkatnya mobilitas dan peluang ekonomi yang berdampak pada perluasan struktur sosial dan tata ruang permukiman kota.\n\nPemahaman sejarah atas keterkaitan perubahan dan keberlanjutan ini sangat bermanfaat sebagai dasar pertimbangan masyarakat dan pemimpin daerah dalam merencanakan kebijakan saat ini. Dengan belajar dari proses dinamika kota tersebut, pembangunan fasilitas perdagangan dan penataan penduduk dapat dirancang secara adaptif tanpa mengorbankan mekanisme musyawarah serta kohesi sosial yang selama ini menjaga stabilitas masyarakat.',
      'Hubungan sebab-akibat pada kasus kota tersebut hanya dapat dijelaskan melalui pendekatan sinkronis statis tanpa memperhatikan urutan waktu sebelum dan sesudah dibukanya jalur perdagangan. Pertambahan penduduk dipandang sebagai penyebab tunggal terbukanya jalur perdagangan, bukan sebaliknya, sehingga dinamika ekonomi tidak dipengaruhi oleh pembangunan prasarana transportasi.\n\nDalam merumuskan keputusan masyarakat saat ini, kajian sejarah semacam itu hanya bermanfaat sebagai hiburan rekreatif bagi pembaca biografi tokoh perintis pasar tanpa memberi masukan praktis bagi tata kelola sosial-ekonomi kota.',
      'Perubahan ekonomi dan keberlanjutan musyawarah pada kota tersebut membuktikan bahwa sejarah bersifat siklis dan pasti berulang identik dari generasi ke generasi tanpa campur tangan pilihan manusia. Baik pertumbuhan perdagangan maupun pertambahan penduduk sepenuhnya terjadi karena faktor alamiah yang tidak berkaitan dengan kebijakan pembangunan jalur niaga.\n\nDengan demikian, manfaat sejarah bagi masyarakat kini terbatas pada pencatatan kronik tahunan jumlah pedagang tanpa dapat dimanfaatkan untuk mengevaluasi dampak sosial atau merancang kebijakan tata ruang pada masa mendatang.',
    ],
    correctIndices: [2],
    explanation:
      'Sesuai pedoman penilaian, jawaban yang tepat mengidentifikasi unsur perubahan (jalur perdagangan, ekonomi, penduduk) dan keberlanjutan (musyawarah kampung), menjelaskan hubungan sebab-akibat serta dampak sosialnya, dan merumuskan manfaat pengalaman sejarah bagi perencanaan kebijakan masa kini.',
  },
  {
    id: 'p3-uraian-2',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Perancangan Kritik Sumber Foto Kemerdekaan (Bab 9)',
    stimulus:
      'Peneliti menemukan foto yang diklaim berasal dari masa awal kemerdekaan. Pakaian, kendaraan, papan nama, dan keterangan pemilik foto menimbulkan keraguan tentang tanggal serta lokasi pengambilannya.',
    question:
      'Rancanglah langkah kritik eksternal dan kritik internal untuk menguji foto tersebut. Jelaskan jenis bukti pembanding yang diperlukan dan cara menarik kesimpulan secara bertanggung jawab.',
    options: [
      'Rancangan kritik eksternal dilakukan dengan meneliti keaslian material dan asal-usul foto, mencakup pemeriksaan jenis kertas, teknik cetak, ciri fisik gambar, jejak fotografer, catatan tanggal dan lokasi, serta metadata bila tersedia, lalu mencocokkan model pakaian, kendaraan, bentuk bangunan, dan gaya ejaan papan nama dengan sumber lain yang benar-benar berasal dari masa awal kemerdekaan. Sementara itu, kritik internal menelaah maksud serta konsistensi keterangan pemilik foto, konteks adegan, dan keselarasan informasi visual tersebut dengan arsip surat kabar, catatan harian, maupun dokumen resmi pemerintah dari kurun waktu yang sama.\n\nBukti pembanding yang wajib dihadirkan mencakup arsip foto pers sezaman, katalog kendaraan/seragam era 1945–1949, peta tata kota lama, serta kesaksian tertulis sezaman. Dalam menarik kesimpulan secara bertanggung jawab, peneliti harus menilai sejauh mana tingkat autentisitas dan kredibilitas foto tersebut secara objektif, mengakui keterbatasan bukti apabila ditemukan keraguan yang belum terjawab, serta menolak memaksakan foto yang terbukti anakronistis ke dalam narasi awal kemerdekaan.',
      'Untuk menguji foto tersebut secara cepat, peneliti cukup menjalankan kritik internal dengan menguji kualitas kertas cetak dan usia tinta cap di laboratorium, karena pemeriksaan sifat fisik foto dianggap sebagai penentu utama kejujuran narasi peristiwa. Keterangan lisan pemilik foto langsung diterima sebagai kebenaran mutlak agar proses penelitian tidak tertunda oleh perbedaan pendapat.\n\nSebagai bukti pembanding, peneliti cukup merujuk pada buku pelajaran sejarah populer terbitan terbaru tanpa perlu memeriksa arsip maupun foto sezaman, lalu langsung menyimpulkan bahwa foto tersebut sah digunakan sebagai bukti primer awal kemerdekaan.',
      'Langkah kritik eksternal dan kritik internal tidak perlu dipisahkan karena keduanya berfokus pada wawancara pemilik foto guna mendengar cerita asal-usul koleksi keluarganya. Ketidaksesuaian bentuk kendaraan maupun gaya tulisan papan nama tidak perlu dipersoalkan apabila pemilik foto merupakan keturunan tokoh pejuang kemerdekaan.\n\nDengan mengutamakan penghormatan terhadap sumber lisan keluarga tersebut, peneliti dapat menarik kesimpulan yang menafsirkan foto sesuai dugaan awal penelitian sambil menyembunyikan informasi mengenai jenis kendaraan yang tampak janggal.',
      'Peneliti langsung memasuki tahap historiografi dengan mendeskripsikan suasana pakaian, kendaraan, dan papan nama di dalam foto menggunakan gaya bahasa yang dramatis agar pembaca dapat membayangkan semangat perjuangan awal kemerdekaan. Pemeriksaan asal-usul serta kesesuaian penanggalan foto dianggap hanya memperlambat penyelesaian karya sejarah.\n\nApabila terdapat perbedaan antara keterangan pemilik foto dan dokumen lain, peneliti cukup memilih salah satu keterangan yang paling mendukung alur tulisan tanpa perlu mencantumkan keterbatasan bukti dalam kesimpulan.',
      'Pengujian foto hanya memerlukan pendekatan diakronik yang membandingkan foto tersebut dengan ilustrasi kerajaan masa lampau untuk melihat kesinambungan budaya berpakaian masyarakat Indonesia. Pemeriksaan ejaan papan nama serta jenis kendaraan dianggap tidak relevan dalam metode penelitian sejarah karena benda modern bukan merupakan objek kajian sejarah.\n\nKesimpulan akhir cukup menyatakan bahwa setiap foto hitam-putih otomatis berasal dari masa revolusi kemerdekaan sehingga layak dipakai tanpa syarat tambahan dalam rekonstruksi sejarah.',
    ],
    correctIndices: [0],
    explanation:
      'Pedoman uraian menuntut rancangan kritik eksternal (asal-usul, bahan, teknik cetak, ciri fisik, fotografer, serta perbandingan pakaian/kendaraan/bangunan/tulisan dengan sumber sezaman), kritik internal (keterangan pemilik, konteks, konsistensi, kecocokan sumber lain), serta penarikan kesimpulan jujur mengenai keaslian dan keterbatasan bukti.',
  },
  {
    id: 'p3-uraian-3',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C5',
    topic: 'Evaluasi Kecenderungan Historiografi & Perbaikan Modern (Bab 10)',
    stimulus:
      'Sebuah buku sejarah hanya membahas kebijakan pejabat kolonial. Buku lain menggunakan arsip pemerintah, surat warga, wawancara, dan data ekonomi untuk menjelaskan pengalaman berbagai kelompok masyarakat.',
    question:
      'Bandingkan kecenderungan kedua buku berdasarkan sudut pandang, pemilihan sumber, dan keluasan pembahasan. Rumuskan perbaikan agar buku pertama lebih mencerminkan historiografi Indonesia modern.',
    options: [
      'Buku pertama lebih unggul dan objektif dibandingkan buku kedua karena memusatkan pembahasan pada keputusan pejabat kolonial yang bersumber dari arsip resmi pemerintahan, sehingga terhindar dari bias emosi wawancara rakyat kecil. Sementara itu, buku kedua cenderung melebar dan kehilangan fokus karena mencampurkan data ekonomi dengan pengalaman kelompok masyarakat biasa.\n\nAgar buku pertama lebih baik, perbaikannya cukup dilakukan dengan mempertebal biografi para gubernur jenderal dan menambah daftar peraturan kolonial tanpa perlu memasukkan suara buruh ataupun petani.',
      'Kedua buku tersebut sama-sama mencerminkan historiografi tradisional karena membahas tata kelola pemerintahan dari sudut pandang kekuasaan atas tanpa memperhatikan pendekatan multidimensional. Perbedaan pemilihan sumber antara arsip resmi dan wawancara warga tidak membawa perubahan berarti terhadap cara suatu peristiwa sejarah dijelaskan.\n\nOleh sebab itu, perbaikan terhadap buku pertama cukup diarahkan pada penambahan unsur kisah kepahlawanan tunggal agar pembaca lebih bersemangat tanpa harus melakukan uji silang antarsumber.',
      'Dari segi sudut pandang, pemilihan sumber, dan keluasan pembahasan, buku pertama sangat elitis dan berpusat pada pejabat kolonial karena hanya mengandalkan sumber resmi penguasa sehingga mengabaikan pengalaman masyarakat luas. Sebaliknya, buku kedua memiliki jangkauan yang jauh lebih utuh, berimbang, dan mencerminkan sifat multidimensional karena memadukan arsip pemerintah, surat pribadi warga, wawancara, serta data ekonomi untuk membaca dinamika berbagai lapisan masyarakat.\n\nPerbaikan paling tepat agar buku pertama mencerminkan historiografi Indonesia modern adalah menggeser perspektif menjadi Indonesiasentris yang kritis: menambahkan pengalaman rakyat kecil (petani, buruh, perempuan, pedagang), menghimpun sumber lokal dan lisan secara berimbang, melakukan kritik eksternal dan internal atas seluruh sumber yang berbeda sudut pandang, serta menerapkan pendekatan multidimensional ilmu-ilmu sosial.',
      'Buku pertama mencerminkan historiografi modern karena meneliti kebijakan negara secara ringkas dan terstruktur, sedangkan buku kedua lebih dekat dengan historiografi kolonial karena terlalu banyak menggunakan arsip pemerintah kolonial dan catatan ekonomi. Penggunaan wawancara warga dianggap berisiko menurunkan nilai keilmuan buku sejarah.\n\nPerbaikan untuk buku pertama sebaiknya dilakukan dengan menghapus seluruh rujukan terhadap masyarakat lokal agar uraian kebijakan hukum kolonial tetap konsisten dari awal sampai akhir.',
      'Kedua buku memiliki keluasan pembahasan yang identik karena sama-sama menelaah peristiwa pada periode kolonial di Indonesia. Faktor sudut pandang penulis serta pemilihan jenis sumber primer maupun sekunder tidak memengaruhi corak historiografi selama urutan tanggal peristiwa ditulis dengan benar secara kronologis.\n\nUntuk menyempurnakan buku pertama menuju historiografi modern, penulis cukup mengganti judul buku dan menambahkan gambar ilustrasi tanpa mengubah isi, sumber, maupun perspektif narasi yang hanya berpusat pada pejabat kolonial.',
    ],
    correctIndices: [2],
    explanation:
      'Buku pertama bercorak elitis dan berpusat pada pejabat kolonial, sedangkan buku kedua lebih utuh karena memadukan beragam sumber dan pengalaman masyarakat luas. Perbaikan menuju historiografi modern dilakukan dengan memasukkan pengalaman rakyat, sumber lokal/lisan, kritik sumber kritis, dan pendekatan multidimensional.',
  },
];
