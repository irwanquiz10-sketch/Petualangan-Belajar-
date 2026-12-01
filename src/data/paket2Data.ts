import { TkaQuestion } from '../types/nusaquest';

export const PAKET_2_QUESTIONS: TkaQuestion[] = [
  // =========================================================================
  // A. PILIHAN GANDA (1–27)
  // =========================================================================
  {
    id: 'p2-pg-1',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Pengertian Sejarah Secara Istilah (Bab 1)',
    stimulus:
      'Dalam pameran kelas, siswa menemukan bahwa kata "sejarah" sering dikaitkan dengan silsilah keluarga. Guru meminta mereka membedakan pengertian sejarah secara istilah dari pengertian yang terlalu luas.',
    question: 'Rumusan yang paling lemah sebagai pengertian sejarah secara istilah adalah ....',
    options: [
      'kajian sistematis tentang kehidupan manusia pada masa lampau berdasarkan jejak yang dapat ditelusuri kembali.',
      'catatan mengenai perubahan masyarakat dari masa ke masa yang disusun melalui penelitian terhadap sumber.',
      'seluruh kejadian yang sedang berlangsung hari ini tanpa hubungan dengan pengalaman manusia pada masa lampau.',
      'rekonstruksi peristiwa terdahulu yang membantu manusia memahami perubahan kehidupan masyarakat masa kini.',
      'peristiwa nyata yang dialami manusia pada masa lampau dan meninggalkan pengaruh bagi generasi berikutnya.',
    ],
    correctIndices: [2],
    explanation:
      'Sejarah secara istilah selalu bertumpu pada masa lampau manusia beserta bukti/jejaknya. Kejadian hari ini yang tidak berhubungan dengan pengalaman masa lampau bukanlah batasan sejarah.',
  },
  {
    id: 'p2-pg-2',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sifat Unik Peristiwa Sejarah (Bab 3)',
    stimulus:
      'Sekolah mengadakan drama pembacaan Proklamasi setiap tahun. Seorang siswa menyatakan bahwa drama tersebut sama dengan peristiwa Proklamasi karena isi teksnya tidak berubah. Guru meminta kelas mengevaluasi pendapat itu.',
    question: 'Alasan paling tepat bahwa Proklamasi merupakan peristiwa unik adalah ....',
    options: [
      'naskahnya dapat dibaca kembali oleh setiap generasi melalui kegiatan peringatan di sekolah.',
      'peristiwa tersebut berlangsung dalam konteks tokoh, waktu, dan keadaan tertentu yang tidak terulang persis.',
      'peristiwa itu menjadi bahan pembelajaran yang terus digunakan dalam pendidikan kewarganegaraan.',
      'makna Proklamasi dapat ditafsirkan berbeda oleh penulis buku sejarah dari masa ke masa.',
      'peringatan kemerdekaan dilaksanakan secara rutin di berbagai daerah setiap tahun.',
    ],
    correctIndices: [1],
    explanation:
      'Sifat unik (einmalig) berarti peristiwa sejarah hanya terjadi satu kali dalam konteks ruang, waktu, pelaku, dan suasana tertentu yang tidak dapat diulang secara persis.',
  },
  {
    id: 'p2-pg-3',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kedudukan Sejarah (Bab 2)',
    stimulus:
      'Dalam kunjungan ke museum, pemandu menjelaskan peristiwa Bandung Lautan Api dengan menyebut waktu, pelaku, dan lokasi. Ia menyusun kembali kejadian berdasarkan sumber dan penafsirannya.',
    question: 'Ketika pemandu menyampaikan kembali rangkaian kejadian tersebut, sejarah berkedudukan sebagai ....',
    options: [
      'peristiwa, karena kejadian masa lalu berlangsung nyata dan hanya terjadi sekali.',
      'ilmu, karena semua pengunjung sedang melakukan pengujian sumber secara sistematis.',
      'kisah, karena peristiwa masa lampau dituturkan kembali berdasarkan rekonstruksi dan penafsiran.',
      'seni, karena seluruh informasi sejarah harus disampaikan dengan bahasa puitis.',
      'mitos, karena setiap penuturan masa lalu selalu mengandung unsur khayalan.',
    ],
    correctIndices: [2],
    explanation:
      'Penuturan kembali hasil rekonstruksi peristiwa masa lampau berdasarkan sumber dan penafsiran pencerita merupakan kedudukan sejarah sebagai kisah.',
  },
  {
    id: 'p2-pg-4',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Sejarah Sebagai Seni & Empati Historis (Bab 2)',
    stimulus:
      'Dua siswa menulis tentang Kongres Pemuda 1928. Siswa pertama menguraikan keputusan kongres berdasarkan arsip. Siswa kedua menggambarkan suasana rapat dengan memadukan kesaksian dan konteks zaman.',
    question: 'Jika ingin membuat pembaca memahami suasana masa lalu secara hidup tanpa meninggalkan fakta, penulis sebaiknya ....',
    options: [
      'menambah dialog rekaan agar cerita terasa dramatis dan mudah diingat.',
      'memilih fakta yang mendukung kesimpulan awal tanpa memeriksa sumber lain.',
      'menghindari konteks sosial agar uraian tetap singkat dan objektif.',
      'membangun kedekatan intelektual dan emosional melalui pemahaman sumber serta suasana zaman.',
      'mengutamakan keindahan bahasa meskipun urutan kejadian tidak dapat dipastikan.',
    ],
    correctIndices: [3],
    explanation:
      'Sejarah sebagai seni menuntut empati historis, yakni kedekatan intelektual dan emosional terhadap suasana zaman dengan tetap berpijak kuat pada bukti sumber.',
  },
  {
    id: 'p2-pg-5',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Subjektivitas Dalam Kisah Sejarah (Bab 3)',
    stimulus:
      'Dua buku membahas peristiwa yang sama. Buku A ditulis mantan pejuang, sedangkan Buku B disusun peneliti asing. Keduanya memakai arsip yang sama, tetapi menekankan sisi berbeda.',
    question: 'Perbedaan penekanan kedua buku paling tepat dijelaskan oleh sifat kisah sejarah yang ....',
    options: [
      'dipengaruhi sudut pandang, latar belakang, dan penafsiran penulis ketika merekonstruksi fakta.',
      'selalu berubah karena sumber primer tidak dapat digunakan lebih dari satu kali.',
      'tidak membutuhkan metode penelitian sehingga seluruh isi bergantung pada imajinasi.',
      'hanya dapat ditulis oleh orang yang mengalami peristiwa secara langsung.',
      'wajib menghasilkan kesimpulan yang sama apabila menggunakan satu dokumen.',
    ],
    correctIndices: [0],
    explanation:
      'Sebagai kisah, penulisan sejarah bersifat subjektif karena dipengaruhi latar belakang, sudut pandang, pertanyaan penelitian, dan penafsiran penulis.',
  },
  {
    id: 'p2-pg-6',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Perubahan dan Keberlanjutan (Bab 4)',
    stimulus:
      'Peneliti mencatat kehidupan pasar tradisional pada 1970, 2000, dan 2025. Cara pembayaran berubah dari barter dan uang tunai menjadi pembayaran digital, tetapi tradisi tawar-menawar tetap dijalankan.',
    question: 'Simpulan yang paling tepat tentang perubahan dan keberlanjutan dalam data tersebut adalah ....',
    options: [
      'kemajuan teknologi selalu menghapus seluruh kebiasaan masyarakat yang lebih lama.',
      'masyarakat tidak mengalami perubahan karena kegiatan jual beli tetap berlangsung.',
      'perubahan dan keberlanjutan dapat hadir bersamaan dalam kehidupan yang terus berkembang.',
      'tradisi tawar-menawar membuktikan bahwa teknologi tidak memengaruhi kegiatan ekonomi.',
      'perubahan hanya terjadi apabila seluruh unsur kehidupan masyarakat berganti sekaligus.',
    ],
    correctIndices: [2],
    explanation:
      'Dalam dinamika masyarakat, perubahan sarana (pembayaran digital) dapat terjadi beriringan dengan keberlanjutan nilai/praktik sosial (tradisi tawar-menawar).',
  },
  {
    id: 'p2-pg-7',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Identifikasi Keberlanjutan (Bab 4)',
    stimulus:
      'Perhatikan catatan perkembangan sebuah kota: (1) penduduk bertambah; (2) kebiasaan gotong royong tetap berlangsung; (3) teknologi transportasi berubah; (4) pasar lama tetap menjadi pusat interaksi warga; (5) muncul konflik antargenerasi.',
    question: 'Pasangan keterangan yang paling jelas menunjukkan keberlanjutan dalam kehidupan masyarakat adalah ....',
    options: [
      '(1) dan (3), karena keduanya menunjukkan pertumbuhan dan perubahan dari masa ke masa.',
      '(2) dan (4), karena keduanya menunjukkan unsur kehidupan yang tetap dipertahankan.',
      '(1) dan (5), karena keduanya menunjukkan dinamika sosial yang semakin kompleks.',
      '(3) dan (5), karena keduanya menggambarkan perubahan akibat perkembangan zaman.',
      '(2) dan (3), karena keduanya menunjukkan tradisi yang berubah mengikuti teknologi.',
    ],
    correctIndices: [1],
    explanation:
      'Gotong royong yang tetap berlangsung (2) dan pasar lama yang tetap menjadi pusat interaksi (4) merupakan unsur kesinambungan/keberlanjutan masyarakat.',
  },
  {
    id: 'p2-pg-8',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Cara Berpikir Sinkronis (Bab 5)',
    stimulus:
      'Kelompok siswa membuat tiga rancangan tulisan tentang krisis ekonomi 1998. Rancangan pertama menyusun kejadian menurut bulan, kedua menelusuri sebab-akibat, ketiga membahas ekonomi, politik, dan sosial pada satu kurun.',
    question: 'Rancangan ketiga menerapkan cara berpikir ....',
    options: [
      'diakronis, karena mengikuti perkembangan panjang berdasarkan urutan waktu.',
      'kausalitas, karena hanya mencari penyebab tunggal suatu peristiwa.',
      'sinkronis, karena mengkaji berbagai aspek yang berlangsung bersamaan dalam kurun terbatas.',
      'kronologis, karena hanya mencatat tanggal terjadinya kejadian.',
      'periodisasi, karena membagi sejarah menjadi beberapa babak waktu.',
    ],
    correctIndices: [2],
    explanation:
      'Berpikir sinkronis melebar dalam ruang untuk menelaah berbagai aspek kehidupan (ekonomi, politik, sosial) secara mendalam pada satu kurun waktu terbatas.',
  },
  {
    id: 'p2-pg-9',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Diakronik (Bab 5)',
    stimulus:
      'Kajian berjudul "Perubahan Fungsi Stasiun Kereta Api Semarang dari 1900 hingga 2020" membandingkan bangunan, pengelola, dan layanan pada beberapa periode.',
    question: 'Pernyataan yang tidak tepat sebagai ciri pendekatan diakronik dalam kajian tersebut adalah ....',
    options: [
      'menelusuri perubahan dari satu periode ke periode berikutnya.',
      'membandingkan keadaan pada masa yang berbeda.',
      'memperhatikan proses dan kesinambungan dalam rentang waktu.',
      'membatasi kajian sebagai potret statis pada satu waktu tanpa melihat perkembangan.',
      'menempatkan waktu sebagai unsur penting dalam analisis.',
    ],
    correctIndices: [3],
    explanation:
      'Membatasi kajian sebagai potret statis pada satu waktu merupakan ciri sinkronis sempit, bukan pendekatan diakronik yang memanjang dalam rentang waktu.',
  },
  {
    id: 'p2-pg-10',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sifat Diakronis Lini Masa (Bab 5)',
    stimulus:
      'Sebuah lini masa memuat peristiwa berdirinya RIS, perubahan menjadi NKRI, Dekrit Presiden 1959, dan lahirnya Orde Baru. Semua disusun berdasarkan tanggal.',
    question: 'Alasan paling kuat bahwa lini masa tersebut bersifat diakronis adalah ....',
    options: [
      'membahas banyak wilayah pada waktu yang sama tanpa urutan.',
      'menjelaskan satu masa melalui aspek ekonomi, budaya, dan sosial.',
      'menelusuri rangkaian perkembangan politik dari satu waktu ke waktu berikutnya.',
      'mengelompokkan kejadian berdasarkan kesamaan tema tanpa memperhatikan waktu.',
      'menguraikan struktur masyarakat pada satu periode yang sangat terbatas.',
    ],
    correctIndices: [2],
    explanation:
      'Pendekatan diakronis menelusuri alur proses dan perkembangan suatu tema (ketatanegaraan/politik) dari satu waktu ke waktu berikutnya secara runtut.',
  },
  {
    id: 'p2-pg-11',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Penerapan Pendekatan Diakronik (Bab 5)',
    stimulus:
      'Mira mengkaji perkembangan pertanian di satu kecamatan pada 1980, 2000, dan 2020. Ia membandingkan alat, hasil panen, serta pola kepemilikan lahan.',
    question: 'Pendekatan yang paling sesuai dengan penelitian Mira adalah ....',
    options: [
      'sinkronik, karena membandingkan banyak wilayah pada satu masa.',
      'diakronik, karena menelusuri perubahan pada lokasi yang sama sepanjang waktu.',
      'periodisasi, karena membagi masyarakat berdasarkan sistem kepercayaan.',
      'kronik, karena hanya menyalin catatan tanpa analisis.',
      'kausalitas, karena tidak mempertimbangkan urutan waktu.',
    ],
    correctIndices: [1],
    explanation:
      'Penelitian Mira menelusuri perubahan dan perkembangan objek yang sama melintasi tiga titik waktu (1980, 2000, 2020), sehingga bercorak diakronik.',
  },
  {
    id: 'p2-pg-12',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sifat Penulisan Diakronis (Bab 5)',
    stimulus:
      'Siswa menyusun peristiwa Perang Diponegoro mulai dari pemasangan patok di Tegalrejo, perpindahan markas ke Selarong, hingga penangkapan di Magelang.',
    question: 'Sifat penulisan yang paling tampak pada susunan tersebut adalah ....',
    options: [
      'diakronis, karena mengikuti proses perkembangan peristiwa secara berurutan.',
      'ideografis, karena menolak penjelasan tentang kekhasan peristiwa.',
      'unik, karena seluruh peristiwa sejarah hanya terjadi satu kali.',
      'empiris, karena semua informasi pasti berasal dari pengamatan langsung.',
      'sinkronis, karena membahas berbagai aspek dalam satu waktu.',
    ],
    correctIndices: [0],
    explanation:
      'Susunan peristiwa Perang Diponegoro dari awal pemicu hingga akhir perang mencerminkan sifat diakronis yang mengikuti perkembangan peristiwa secara berurutan.',
  },
  {
    id: 'p2-pg-13',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Konsep Ilmu Sosial dalam Sejarah (Bab 6)',
    stimulus:
      'Dalam tugas tentang peristiwa 1965, siswa memakai konsep stratifikasi sosial dan hubungan antarkelompok, tetapi tidak menyusun urutan kejadian atau perubahan dari waktu ke waktu.',
    question: 'Pendekatan yang digunakan siswa dan bukan cara berpikir sejarah secara kronologis adalah ....',
    options: [
      'diakronik, yang menelusuri perubahan sepanjang waktu.',
      'sinkronik, yang mengkaji banyak aspek dalam satu kurun.',
      'sosiologi, yang menelaah struktur dan hubungan dalam masyarakat.',
      'kronologi, yang menyusun kejadian berdasarkan urutan waktu.',
      'kausalitas, yang menghubungkan sebab dan akibat peristiwa.',
    ],
    correctIndices: [2],
    explanation:
      'Konsep stratifikasi sosial dan hubungan antarkelompok tanpa menelusuri urutan waktu merupakan pinjaman langsung dari pendekatan sosiologi.',
  },
  {
    id: 'p2-pg-14',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Konsep Kronologi Sejarah (Bab 5)',
    stimulus:
      'Kelompok belajar menyusun urutan: Jepang menyerah, golongan muda membawa Soekarno-Hatta ke Rengasdengklok, naskah dirumuskan, lalu Proklamasi dibacakan.',
    question: 'Istilah yang tepat untuk susunan kejadian berdasarkan urutan waktu tersebut adalah ....',
    options: [
      'periodisasi, yaitu pembagian masa menurut ciri tertentu.',
      'kronologi, yaitu penyusunan peristiwa dari awal hingga akhir berdasarkan waktu.',
      'kronik, yaitu catatan yang selalu memuat penafsiran mendalam.',
      'historiografi, yaitu kritik terhadap keaslian dokumen.',
      'heuristik, yaitu kegiatan menguji kredibilitas isi sumber.',
    ],
    correctIndices: [1],
    explanation:
      'Kronologi adalah penataan rangkaian peristiwa sesuai urutan waktu kejadian dari awal hingga akhir agar hubungan prosesnya runtut dan bebas anakronisme.',
  },
  {
    id: 'p2-pg-15',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Kegunaan Rekreatif Sejarah (Bab 7)',
    stimulus:
      'Seorang pembaca menikmati biografi tokoh penjelajah. Ia merasa seolah ikut mengunjungi tempat-tempat jauh dan memperoleh hiburan dari kisah perjalanan tersebut.',
    question: 'Manfaat sejarah yang paling dominan dirasakan pembaca adalah ....',
    options: [
      'edukatif, karena memperoleh pedoman moral dari masa lalu.',
      'inspiratif, karena terdorong meniru keberanian tokoh.',
      'instruktif, karena sejarah menjadi bahan keterampilan teknis.',
      'rekreatif, karena kisah masa lalu memberi kesenangan dan kepuasan batin.',
      'politis, karena sejarah digunakan untuk menentukan kebijakan negara.',
    ],
    correctIndices: [3],
    explanation:
      'Fungsi rekreatif sejarah memberikan kenikmatan estetis, hiburan sehat, serta kepuasan batin seolah pembaca menjelajahi ruang dan waktu masa lampau.',
  },
  {
    id: 'p2-pg-16',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Contoh Fungsi Rekreatif (Bab 7)',
    stimulus:
      'Seorang siswa membaca kisah ekspedisi samudra dan merasa terhibur oleh gambaran perjalanan, tempat, serta pengalaman para pelaut masa lampau.',
    question: 'Contoh yang paling tepat menunjukkan fungsi rekreatif sejarah adalah ....',
    options: [
      'guru menjelaskan sistem pemerintahan masa lalu untuk mendukung materi PPKn.',
      'kisah perjuangan tokoh mendorong siswa berani menghadapi tantangan.',
      'buku perjalanan sejarah membuat pembaca larut dan menikmati gambaran kehidupan masa lampau.',
      'sejarah pertanian dipakai sebagai bahan praktik pengolahan lahan.',
      'perjuangan pahlawan mendorong generasi muda berprestasi.',
    ],
    correctIndices: [2],
    explanation:
      'Fungsi rekreatif tampak saat pembaca menikmati dan merasa terhibur oleh gambaran kisah perjalanan kehidupan masa lampau.',
  },
  {
    id: 'p2-pg-17',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Heuristik Penelitian Sejarah (Bab 9)',
    stimulus:
      'Dimas mencari arsip, surat kabar, foto, dan wawancara untuk penelitian sejarah lokal. Ia baru mencatat lokasi penyimpanan dan identitas sumber.',
    question: 'Tahap penelitian sejarah yang sedang dilakukan Dimas adalah ....',
    options: [
      'heuristik, yaitu pencarian dan pengumpulan sumber yang relevan.',
      'verifikasi, yaitu pengujian keaslian dan kredibilitas sumber.',
      'interpretasi, yaitu penafsiran fakta yang telah diuji.',
      'historiografi, yaitu penulisan hasil penelitian.',
      'periodisasi, yaitu pembagian waktu menjadi beberapa babak.',
    ],
    correctIndices: [0],
    explanation:
      'Heuristik adalah tahap awal penelitian sejarah untuk melacak, menemukan, dan menghimpun beragam sumber yang relevan sebelum diverifikasi.',
  },
  {
    id: 'p2-pg-18',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sumber Primer Lisan (Bab 8)',
    stimulus:
      'Dalam wawancara, seorang mantan anggota palang merah menceritakan pertolongan yang ia berikan saat pertempuran dan menunjukkan foto yang diambilnya pada hari kejadian.',
    question: 'Kesaksian lisan orang tersebut tergolong sumber primer karena ....',
    options: [
      'ditulis ulang oleh peneliti dalam laporan akademik.',
      'berisi ringkasan dari berbagai buku sejarah.',
      'disampaikan oleh orang yang mengalami atau menyaksikan kejadian secara langsung.',
      'selalu berbentuk dokumen resmi pemerintah.',
      'telah melalui proses interpretasi sejarawan.',
    ],
    correctIndices: [2],
    explanation:
      'Kesaksian lisan dari pelaku atau saksi mata yang menyaksikan/mengalami langsung peristiwa pada zamannya diklasifikasikan sebagai sumber primer.',
  },
  {
    id: 'p2-pg-19',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Sumber Sekunder Sejarah (Bab 8)',
    stimulus:
      'Peneliti tentang bencana letusan gunung mengumpulkan buku kajian yang ditulis puluhan tahun kemudian oleh akademisi yang tidak mengalami kejadian, berdasarkan arsip dan kesaksian.',
    question: 'Bahan yang paling tepat dikategorikan sebagai sumber sekunder adalah ....',
    options: [
      'catatan harian warga yang berada di lokasi saat letusan.',
      'foto asli yang diambil fotografer pada hari kejadian.',
      'laporan analisis akademisi yang menyintesis arsip dan kesaksian setelah peristiwa.',
      'rekaman suara petugas yang memberi laporan langsung saat bencana.',
      'benda yang ditemukan di lokasi letusan.',
    ],
    correctIndices: [2],
    explanation:
      'Sumber sekunder disusun oleh pihak yang tidak mengalami atau menyaksikan langsung peristiwa, melainkan mengolah/menyintesis sumber primer sesudahnya.',
  },
  {
    id: 'p2-pg-20',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tujuan Penggunaan Sumber Sejarah (Bab 8)',
    stimulus:
      'Sebuah tim menilai fungsi sumber sejarah. Mereka mencatat bahwa sumber dapat menjadi bukti, memperkuat kredibilitas penelitian, dan membantu rekonstruksi masa lalu.',
    question: 'Pasangan tujuan penggunaan sumber sejarah yang paling tepat adalah ....',
    options: [
      'menonjolkan tokoh penguasa dan menciptakan anakronisme.',
      'memperkuat kredibilitas penelitian dan menjadi bukti keberadaan peristiwa.',
      'menggantikan seluruh proses kritik dan interpretasi.',
      'membuat cerita selalu berpusat pada raja.',
      'menghindari perbandingan antarsumber agar penelitian cepat selesai.',
    ],
    correctIndices: [1],
    explanation:
      'Sumber sejarah berfungsi sebagai bukti empiris keberadaan peristiwa masa lampau sekaligus memperkuat kredibilitas ilmiah karya sejarah.',
  },
  {
    id: 'p2-pg-21',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Tahap Interpretasi (Bab 9)',
    stimulus:
      'Catatan kerja peneliti: hari pertama mengumpulkan arsip, hari kedua memeriksa keaslian, hari ketiga membandingkan isi dan menafsirkan makna, hari keempat menulis laporan.',
    question: 'Kegiatan pada hari ketiga termasuk tahap ....',
    options: [
      'heuristik, karena mengumpulkan sumber.',
      'kritik eksternal, karena memeriksa bahan fisik.',
      'interpretasi, karena menafsirkan dan menghubungkan fakta.',
      'historiografi, karena menyusun tulisan akhir.',
      'kronologi, karena menentukan tanggal kejadian.',
    ],
    correctIndices: [2],
    explanation:
      'Menafsirkan makna fakta sejarah (analisis) dan merangkainya menjadi kesatuan makna (sintesis) setelah verifikasi adalah tahap interpretasi.',
  },
  {
    id: 'p2-pg-22',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Ukuran Keberhasilan Historiografi (Bab 9)',
    stimulus:
      'Dua tulisan memakai data korban dan waktu pertempuran yang sama. Tulisan pertama berupa daftar angka, sedangkan tulisan kedua menjelaskan konteks warga dengan tetap merujuk sumber.',
    question: 'Ukuran keberhasilan historiografi yang paling tepat adalah ....',
    options: [
      'menambahkan dialog yang tidak tercatat agar pembaca terharu.',
      'menghilangkan fakta yang mengganggu alur cerita.',
      'menggunakan istilah sulit agar tampak ilmiah.',
      'menyajikan fakta secara bertanggung jawab sekaligus membangun uraian yang hidup dan dapat dipahami.',
      'menulis sepanjang mungkin tanpa memperhatikan susunan.',
    ],
    correctIndices: [3],
    explanation:
      'Historiografi yang bermutu memadukan ketepatan fakta yang dapat dipertanggungjawabkan dengan penuturan logis, hidup, dan komunikatif bagi pembaca.',
  },
  {
    id: 'p2-pg-23',
    type: 'PG',
    cognitiveLevel: 'C6',
    topic: 'Makna Pendekatan Multidimensional (Bab 6)',
    stimulus:
      'Penelitian tentang perdagangan rempah menggabungkan sejarah, ekonomi, geografi, dan antropologi untuk menjelaskan jalur niaga serta kehidupan masyarakat pelabuhan.',
    question: 'Makna pendekatan multidimensional dalam penelitian tersebut adalah ....',
    options: [
      'memakai beberapa disiplin ilmu untuk menjelaskan peristiwa dari berbagai sisi.',
      'mengumpulkan banyak penulis agar tiap orang membuat satu bab.',
      'memakai banyak sumber tanpa menguji keandalannya.',
      'membandingkan beberapa negara tanpa memperhatikan konteks sejarah.',
      'menyusun peristiwa hanya berdasarkan urutan tanggal.',
    ],
    correctIndices: [0],
    explanation:
      'Pendekatan multidimensional menggunakan konsep dan teori berbagai disiplin ilmu sosial untuk menelaah peristiwa sejarah secara menyeluruh dari banyak dimensi.',
  },
  {
    id: 'p2-pg-24',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Tradisional (Bab 10)',
    stimulus:
      'Dalam sebuah babad, raja digambarkan memperoleh wahyu, memiliki kesaktian, dan selalu menang karena mendapat perlindungan dewa.',
    question: 'Tujuan yang paling mungkin dari penggunaan unsur supranatural dalam historiografi tradisional adalah ....',
    options: [
      'menjelaskan struktur ekonomi masyarakat secara statistik.',
      'mengukuhkan kewibawaan raja dan legitimasi kekuasaannya melalui gambaran kesaktian.',
      'menonjolkan pengalaman petani sebagai pelaku utama sejarah.',
      'menguji sumber melalui kritik eksternal dan internal.',
      'menyajikan sejarah secara netral tanpa kepentingan penguasa.',
    ],
    correctIndices: [1],
    explanation:
      'Historiografi tradisional menonjolkan unsur religio-magis atau kesaktian raja untuk melegitimasi kedudukan dan kewibawaan penguasa di mata rakyat.',
  },
  {
    id: 'p2-pg-25',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Nasional (Bab 10)',
    stimulus:
      'Tulisan tentang Cut Nyak Dien menekankan perlawanan terhadap kolonialisme dan menggambarkan tokoh sebagai pejuang yang mempertahankan tanah air.',
    question: 'Jenis historiografi yang paling sesuai dengan sudut pandang tulisan tersebut adalah ....',
    options: [
      'tradisional, karena berpusat pada silsilah dan unsur gaib.',
      'kolonial, karena memakai sudut pandang pemerintah penjajah.',
      'nasional, karena menonjolkan perjuangan bangsa Indonesia melawan kolonialisme.',
      'lokal, karena hanya boleh membahas satu wilayah.',
      'modern, karena pasti menggunakan seluruh disiplin ilmu sosial.',
    ],
    correctIndices: [2],
    explanation:
      'Historiografi nasional berpusat pada perjuangan bangsa Indonesia melawan kolonialisme guna membangun kesadaran kebangsaan dan kepahlawanan.',
  },
  {
    id: 'p2-pg-26',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Kolonial (Bab 10)',
    stimulus:
      'Laporan pemerintahan kolonial banyak membahas pembangunan kantor, perkebunan, dan keberhasilan pejabat Eropa. Penduduk pribumi hanya disebut sebagai tenaga kerja.',
    question: 'Alasan paling kuat menyebut tulisan tersebut berorientasi pada sejarah bangsa penjajah adalah ....',
    options: [
      'pusat uraian adalah kegiatan dan kepentingan orang Eropa, sedangkan penduduk pribumi menjadi latar.',
      'tulisan memusatkan pengalaman rakyat dan perjuangan kemerdekaan.',
      'penulis menggunakan sumber lisan masyarakat desa secara seimbang.',
      'tulisan menempatkan petani sebagai penggerak utama perubahan.',
      'uraian menggabungkan perspektif ekonomi, sosial, dan budaya masyarakat lokal.',
    ],
    correctIndices: [0],
    explanation:
      'Historiografi kolonial bersifat Eurosentris/Belandasentris: aktivitas dan kepentingan penguasa kolonial menjadi fokus utama, sementara pribumi diposisikan di pinggiran.',
  },
  {
    id: 'p2-pg-27',
    type: 'PG',
    cognitiveLevel: 'C5',
    topic: 'Historiografi Indonesia Modern (Bab 10)',
    stimulus:
      'Dua buku sejarah dibandingkan. Buku P berpusat pada keputusan pejabat dan tokoh besar, sedangkan Buku Q membahas buruh, petani, perempuan, dan sumber lokal.',
    question: 'Ciri yang paling tidak sesuai dengan historiografi Indonesia modern pada Buku P adalah ....',
    options: [
      'menggunakan sudut pandang Indonesia sebagai pelaku sejarah.',
      'mengkaji pengalaman kelompok masyarakat yang beragam.',
      'menguji sumber secara kritis dan analitis.',
      'membatasi pembahasan pada tokoh besar dan politik serta mengabaikan kehidupan rakyat.',
      'memanfaatkan pendekatan ilmu sosial untuk memperluas penjelasan.',
    ],
    correctIndices: [3],
    explanation:
      'Historiografi modern menolak penulisan elitis yang hanya berpusat pada tokoh besar dan politik istana/pejabat dengan mengabaikan kehidupan rakyat luas.',
  },

  // =========================================================================
  // B. PILIHAN GANDA KOMPLEKS (1–5)
  // =========================================================================
  {
    id: 'p2-pgk-1',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Definisi Sejarah Menurut Para Ahli (Bab 1)',
    stimulus:
      'Panitia membuat infografik tentang definisi sejarah dari beberapa pemikir. Periksa pernyataan berikut berdasarkan konsep para ahli.',
    question: 'Manakah pernyataan yang tepat?',
    options: [
      'Ibnu Khaldun mengaitkan sejarah dengan kehidupan dan perubahan masyarakat manusia.',
      'Herodotus dikenal sebagai sejarawan yang menulis penyelidikan tentang peristiwa dan tindakan manusia.',
      'Collingwood memandang sejarah sebagai penyelidikan tentang tindakan manusia pada masa lampau.',
      'Kuntowijoyo menyatakan sejarah tidak memerlukan bukti karena seluruh kisah masa lalu dapat diterima sebagai legenda.',
      'Nugroho Notosusanto membatasi sejarah hanya pada silsilah keluarga kerajaan.',
    ],
    correctIndices: [0, 1, 2],
    explanation:
      'Ibnu Khaldun, Herodotus, dan R.G. Collingwood menekankan penyelidikan kehidupan/tindakan manusia masa lampau berbasis bukti; Kuntowijoyo menuntut empirisme sumber dan Nugroho Notosusanto membahas masyarakat luas.',
  },
  {
    id: 'p2-pgk-2',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Pendekatan Diakronik dan Sinkronik (Bab 5)',
    stimulus:
      'Dua penelitian tentang pelabuhan disusun. Penelitian pertama mengikuti perubahan fungsi pelabuhan selama beberapa abad. Penelitian kedua mengkaji ekonomi, budaya, dan struktur sosial pada satu masa.',
    question: 'Pilihlah pernyataan yang tepat mengenai pendekatan diakronik dan sinkronik.',
    options: [
      'Diakronik menekankan perkembangan peristiwa dalam rentang waktu.',
      'Sinkronik memperluas kajian pada berbagai aspek dalam ruang dan kurun waktu terbatas.',
      'Diakronik mengabaikan urutan waktu dan hanya memotret satu keadaan.',
      'Sinkronik dapat digunakan untuk mengkaji struktur sosial pada masa tertentu.',
      'Sinkronik selalu menyusun peristiwa menurut tanggal dari paling awal.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Diakronik memanjang dalam waktu dan menelusuri perkembangan; sinkronik melebar dalam ruang pada satu masa untuk mengkaji struktur sosial dan berbagai aspek kehidupan.',
  },
  {
    id: 'p2-pgk-3',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Dasar Penyusunan Periodisasi (Bab 5)',
    stimulus:
      'Dalam menyusun periodisasi, seorang sejarawan memakai perubahan politik, sedangkan sejarawan lain memakai perubahan ekonomi dan pengaruh luar.',
    question: 'Pernyataan yang tepat tentang dasar periodisasi adalah ....',
    options: [
      'Periodisasi dapat disusun berdasarkan aspek politik dan ketatanegaraan.',
      'Dasar ekonomi dapat digunakan untuk membedakan babak perkembangan masyarakat.',
      'Semua sejarawan wajib menggunakan satu dasar periodisasi yang sama.',
      'Pengaruh dari luar dapat menjadi pertimbangan dalam pembabakan sejarah.',
      'Periodisasi hanya boleh didasarkan pada pergantian raja.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Periodisasi bersifat konseptual dan bergantung fokus kajian: dapat memakai kriteria politik (seperti Soekanto), perubahan ekonomi, atau pengaruh peradaban luar (seperti Sartono Kartodirdjo).',
  },
  {
    id: 'p2-pgk-4',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Tujuan Kritik Sumber (Bab 9)',
    stimulus:
      'Sebuah dokumen lama diuji melalui pemeriksaan kertas, tinta, tanda tangan, isi, dan kesesuaian dengan sumber sezaman.',
    question: 'Tujuan kritik sumber yang tepat ditunjukkan oleh pernyataan ....',
    options: [
      'menilai keaslian fisik dokumen.',
      'menilai kredibilitas isi dan kesaksian.',
      'mengubah isi dokumen agar sesuai dugaan peneliti.',
      'membandingkan keterangan dengan sumber lain.',
      'mengabaikan sumber yang berbeda pendapat tanpa pemeriksaan.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Kritik sumber (verifikasi) bertujuan menilai autentisitas fisik (kritik eksternal), kredibilitas isi/kesaksian (kritik internal), dan koroborasi/perbandingan antarsumber.',
  },
  {
    id: 'p2-pgk-5',
    type: 'PGK',
    cognitiveLevel: 'C5',
    topic: 'Ciri Historiografi Modern (Bab 10)',
    stimulus:
      'Penelitian tentang gerakan sosial memakai arsip pemerintah, surat pribadi, wawancara warga, dan konsep sosiologi untuk melihat peran berbagai kelompok.',
    question: 'Pilihlah ciri historiografi modern yang sesuai.',
    options: [
      'menggunakan pendekatan multidimensional.',
      'menguji sumber secara kritis.',
      'selalu berpusat pada raja dan keluarga istana.',
      'memperhatikan peran masyarakat luas.',
      'menjelaskan kejadian terutama melalui unsur gaib.',
    ],
    correctIndices: [0, 1, 3],
    explanation:
      'Historiografi modern ditandai oleh pendekatan multidimensional ilmu sosial, pengujian sumber secara kritis, serta perhatian pada peran masyarakat luas.',
  },

  // =========================================================================
  // C. BENAR-SALAH MULTI-PERNYATAAN (1–5)
  // =========================================================================
  {
    id: 'p2-bs-1',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Fungsi Edukatif dan Rekreatif Sejarah (Bab 7)',
    stimulus:
      'Sejarah memiliki fungsi edukatif dan rekreatif. Pembelajaran sejarah dapat membantu siswa membandingkan masa lalu dan masa kini, sekaligus memenuhi rasa ingin tahu tentang kehidupan manusia.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Sejarah dapat membantu manusia menilai perubahan kehidupan dari masa ke masa.',
        isTrue: true,
      },
      {
        text: 'Kisah sejarah dapat memberi kepuasan dan memenuhi rasa ingin tahu pembacanya.',
        isTrue: true,
      },
      {
        text: 'Tahap heuristik, kritik, interpretasi, dan historiografi merupakan fungsi sejarah menurut C.P. Hill.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar (kegunaan edukatif & C.P. Hill). 2. Benar (kegunaan rekreatif). 3. Salah (heuristik, kritik, interpretasi, dan historiografi adalah tahap metode penelitian sejarah, bukan fungsi menurut C.P. Hill).',
  },
  {
    id: 'p2-bs-2',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Sifat Unik & Kausalitas Peristiwa Sejarah (Bab 3–4)',
    stimulus:
      'Peristiwa Sumpah Pemuda 1928 berlangsung dalam konteks politik dan sosial tertentu. Peringatan yang dilakukan saat ini tidak mengulang peristiwa aslinya.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Peristiwa sejarah dapat terjadi kembali secara persis pada ruang dan waktu yang sama.',
        isTrue: false,
      },
      {
        text: 'Peristiwa sejarah berkaitan dengan konteks ruang, waktu, dan pelaku tertentu.',
        isTrue: true,
      },
      {
        text: 'Hubungan sebab-akibat dapat membantu menjelaskan latar belakang suatu peristiwa.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Salah (peristiwa sejarah bersifat einmalig/unik sehingga tidak berulang persis). 2. Benar. 3. Benar (prinsip kausalitas).',
  },
  {
    id: 'p2-bs-3',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Subjektivitas Penulisan Sejarah (Bab 3)',
    stimulus:
      'Dua penulis mengkaji peristiwa yang sama. Latar sosial, pilihan bahasa, dan kepentingan mereka berbeda sehingga penekanan tulisan juga tidak sama.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Latar belakang penulis dapat memengaruhi sudut pandang dalam penulisan sejarah.',
        isTrue: true,
      },
      {
        text: 'Pilihan kata dan gaya bahasa tidak pernah memengaruhi cara peristiwa digambarkan.',
        isTrue: false,
      },
      {
        text: 'Kepentingan kelompok dapat memengaruhi fakta yang dipilih atau ditonjolkan penulis.',
        isTrue: true,
      },
    ],
    explanation:
      '1. Benar. 2. Salah (pilihan diksi dan gaya bahasa sangat memengaruhi nuansa dan penekanan gambaran peristiwa). 3. Benar.',
  },
  {
    id: 'p2-bs-4',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Karakteristik Historiografi Kolonial (Bab 10)',
    stimulus:
      'Laporan kolonial menggambarkan perlawanan rakyat sebagai gangguan keamanan dan lebih banyak membahas kebijakan pejabat Eropa.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi kolonial cenderung memakai sudut pandang pemerintah penjajah.',
        isTrue: true,
      },
      {
        text: 'Pejuang lokal dalam tulisan kolonial dapat digambarkan secara negatif atau diskriminatif.',
        isTrue: true,
      },
      {
        text: 'Historiografi kolonial selalu menjadikan rakyat pribumi sebagai pusat pembahasan.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar (misalnya menyebut pejuang sebagai pemberontak/pengacau). 3. Salah (pusat pembahasan historiografi kolonial adalah kepentingan penguasa Eropa).',
  },
  {
    id: 'p2-bs-5',
    type: 'BS',
    cognitiveLevel: 'C5',
    topic: 'Karakteristik Historiografi Modern (Bab 10)',
    stimulus:
      'Sebuah penelitian mengkaji petani, buruh, dan perempuan dengan memakai arsip, wawancara, serta analisis sosial ekonomi.',
    question: 'Nilailah setiap pernyataan berikut!',
    options: ['Benar', 'Salah'],
    correctIndices: [0],
    bsStatements: [
      {
        text: 'Historiografi modern dapat mengangkat kelompok masyarakat yang sebelumnya kurang mendapat perhatian.',
        isTrue: true,
      },
      {
        text: 'Pendekatan multidimensional memanfaatkan konsep dari beberapa disiplin ilmu.',
        isTrue: true,
      },
      {
        text: 'Historiografi modern harus menonjolkan unsur kesaktian dan legitimasi raja.',
        isTrue: false,
      },
    ],
    explanation:
      '1. Benar. 2. Benar. 3. Salah (unsur kesaktian dan legitimasi raja merupakan ciri khas historiografi tradisional, bukan modern).',
  },

  // =========================================================================
  // D. PILIHAN GANDA ANALITIS (Konversi Uraian 1–3 dengan Pilihan >= 1 Paragraf)
  // =========================================================================
  {
    id: 'p2-uraian-1',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Pengertian & Relevansi Sejarah Roeslan Abdulgani (Bab 1 & 7)',
    stimulus:
      'Sejarah tidak hanya menyajikan cerita masa lalu, tetapi juga membantu manusia memahami perubahan masyarakat. Roeslan Abdulgani menekankan pentingnya kajian sistematis dan penilaian kritis terhadap perkembangan manusia.',
    question:
      'Jelaskan pengertian sejarah menurut Roeslan Abdulgani. Analisis bagaimana hasil kajian sejarah dapat digunakan untuk mempertimbangkan keputusan masa kini dan merencanakan masa depan.',
    options: [
      'Menurut Roeslan Abdulgani, sejarah merupakan kumpulan kisah kepahlawanan tokoh besar yang diwariskan secara turun-temurun untuk memperkuat kebanggaan generasi penerus tanpa perlu diuji ulang secara akademis. Dalam pandangan ini, hasil kajian sejarah cukup dihafalkan sebagai rangkaian tanggal penting agar masyarakat mengingat jasa leluhur tanpa harus melakukan penilaian kritis terhadap konteks sosialnya.\n\nDengan berfokus pada hafalan peristiwa masa lalu, pengambilan keputusan pada masa kini menjadi lebih seragam karena kebijakan masa depan cukup meniru langkah yang dilakukan penguasa terdahulu secara langsung tanpa mempertimbangkan perbedaan situasi zaman.',
      'Roeslan Abdulgani mendefinisikan sejarah sebagai cabang ilmu pengetahuan yang meneliti dan menyelidiki secara sistematis keseluruhan perkembangan masyarakat serta kemanusiaan di masa lampau beserta segala kejadiannya, guna kemudian menilai secara kritis seluruh hasil penelitian tersebut. Penekanan pada sifat sistematis dan penilaian kritis ini memastikan bahwa sejarah tidak sekadar mengumpulkan cerita, melainkan menguji makna perubahan masyarakat secara rasional dan bertanggung jawab.\n\nHasil kajian yang telah dinilai secara kritis tersebut selanjutnya berperan sebagai sumber pertimbangan dalam mengambil keputusan masa kini sekaligus sebagai pedoman untuk merencanakan arah masa depan. Dengan memahami pola sebab-akibat, keberhasilan, dan kesalahan kebijakan terdahulu, masyarakat dan pengambil keputusan dapat menghindari pengulangan kekeliruan yang sama serta merumuskan strategi pembangunan masa depan yang lebih bijaksana dan kontekstual.',
      'Roeslan Abdulgani memandang sejarah semata-mata sebagai catatan kronik pemerintahan yang berfungsi merekam perubahan hukum tata negara dari satu rezim ke rezim lainnya tanpa menyentuh dinamika kemanusiaan masyarakat luas. Kajian sejarah dalam perspektif tersebut dianggap selesai ketika urutan waktu kejadian telah tersusun rapi dalam bentuk lini masa resmi negara.\n\nAkibatnya, kegunaan sejarah bagi masa kini dan masa depan terbatas pada penentuan tahun berdirinya suatu lembaga, sehingga masyarakat umum tidak dapat memanfaatkan hasil penelitian sejarah sebagai bahan evaluasi sosial, ekonomi, ataupun perencanaan kebijakan publik jangka panjang.',
      'Dalam rumusan Roeslan Abdulgani, sejarah adalah cabang seni sastra yang mengutamakan keindahan narasi untuk menghibur pembaca melalui rekonstruksi bebas terhadap kehidupan masa lampau. Penilaian kritis dalam kajian sejarah dianggap kurang diperlukan karena setiap pembaca berhak menafsirkan cerita masa lalu sesuai imajinasinya tanpa terikat pada verifikasi bukti empiris.\n\nKarena sifatnya yang bebas tersebut, keputusan masa kini dan perencanaan masa depan tidak dapat disandarkan pada kajian sejarah, melainkan sepenuhnya harus mengandalkan ilmu eksakta dan proyeksi ekonomi modern yang terlepas dari pengalaman historis masyarakat.',
      'Roeslan Abdulgani merumuskan sejarah sebagai proses penyelidikan ramalan masa depan yang disusun berdasarkan pola berulangnya peristiwa alam dan siklus pemerintahan secara persis dari abad ke abad. Karena meyakini bahwa peristiwa sejarah selalu berulang identik dalam ruang dan waktu yang sama, peneliti hanya perlu memetakan siklus tahunan untuk memastikan peristiwa yang akan terjadi.\n\nDengan kerangka deterministik semacam itu, hasil kajian sejarah digunakan untuk memprediksi kejadian masa depan secara mutlak, bukan sebagai bahan refleksi kritis atau pertimbangan rasional bagi manusia dalam memilih keputusan sosial pada masa kini.',
    ],
    correctIndices: [1],
    explanation:
      'Sesuai pedoman penilaian, jawaban yang lengkap dan tepat memuat pengertian sejarah menurut Roeslan Abdulgani (kajian sistematis perkembangan masyarakat & kemanusiaan masa lampau serta penilaian kritis atas hasilnya) sekaligus menjelaskan fungsinya sebagai pedoman keputusan masa kini dan perencanaan masa depan.',
  },
  {
    id: 'p2-uraian-2',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C6',
    topic: 'Prosedur Kritik Eksternal & Internal Foto Sejarah (Bab 9)',
    stimulus:
      'Seorang peneliti menemukan foto yang diklaim berasal dari masa Perang Kemerdekaan. Namun, jenis seragam, kendaraan, dan tulisan pada papan di foto diduga tidak sesuai dengan tahun yang tercantum.',
    question:
      'Rancanglah prosedur kritik eksternal dan internal untuk menguji foto tersebut. Jelaskan pula bagaimana hasil pengujian memengaruhi keabsahan rekonstruksi sejarah.',
    options: [
      'Prosedur pengujian dimulai dengan langsung mewawancarai kolektor foto untuk menanyakan makna heroik dari adegan pertempuran di dalamnya tanpa memeriksa bahan cetak maupun ciri visual objek foto. Langkah ini disebut kritik eksternal karena peneliti berhubungan dengan pihak luar di luar lembaga arsip resmi negara.\n\nSetelah makna cerita dari pemilik foto dicatat, peneliti dapat langsung memasukkan foto tersebut sebagai ilustrasi utama buku sejarah tanpa perlu membandingkannya dengan arsip sezaman, sebab semua foto lama otomatis memiliki keabsahan faktual yang sama dalam rekonstruksi sejarah.',
      'Untuk menguji foto tersebut, peneliti cukup melakukan kritik internal dengan cara mengukur ketebalan kertas cetak, komposisi kimia film negatif, dan usia tinta stempel di balik foto tersebut di laboratorium forensik. Pemeriksaan unsur fisik tersebut dianggap sudah cukup untuk membuktikan kebenaran peristiwa yang digambarkan di dalam foto.\n\nJika hasil uji laboratorium menunjukkan kertasnya tua, peneliti tidak perlu lagi memeriksa ketidaksesuaian jenis seragam, kendaraan, ataupun ejaan papan nama, karena usia material fisik secara otomatis menjamin keabsahan seluruh isi rekonstruksi sejarah.',
      'Prosedur kritik eksternal dirancang dengan memeriksa ciri fisik dan asal-usul foto secara menyeluruh, meliputi bahan kertas, teknik cetak, jenis emulsi, metadata atau riwayat penyimpanan, identitas fotografer, serta mencocokkan bentuk seragam, tipe kendaraan, dan ejaan tulisan pada papan dengan arsip maupun foto lain yang benar-benar sezaman pada masa Perang Kemerdekaan. Langkah ini bertujuan memastikan autentisitas atau keaslian fisik dan penanggalan foto agar terhindar dari anakronisme.\n\nSelanjutnya, kritik internal dilakukan dengan mengevaluasi konteks pengambilan gambar, kemungkinan rekayasa pementasan ulang, kesesuaian keterangan lokasi dan waktu, serta membandingkan informasi visual di dalamnya dengan catatan tertulis atau kesaksian sezaman untuk menguji kredibilitas isi. Hasil kedua pengujian ini sangat menentukan keabsahan rekonstruksi sejarah: apabila terbukti anakronistis atau palsu, foto harus ditolak sebagai bukti primer periode tersebut agar narasi sejarah tidak dibangun di atas sumber yang keliru.',
      'Peneliti perlu menggabungkan tahap heuristik dan historiografi dengan cara memodifikasi keterangan tahun pada papan di foto agar selaras dengan narasi buku sejarah yang sedang disusun. Apabila kendaraan pada foto berasal dari dekade 1970-an, peneliti cukup memotong bagian kendaraan tersebut supaya tampak seperti foto masa Perang Kemerdekaan.\n\nDengan penyuntingan visual semacam itu, keabsahan rekonstruksi sejarah dinilai tetap terjaga karena fokus utama penulisan sejarah adalah kelancaran alur cerita dan kemudahan pemahaman pembaca, bukan keutuhan autentisitas sumber visual.',
      'Pengujian terhadap foto cukup dilakukan melalui pendekatan sinkronis dengan menghitung jumlah orang dan jenis bangunan yang tampak pada gambar, lalu menggolongkannya ke dalam kategori sumber sekunder tanpa membedakan kritik eksternal dan internal. Peneliti tidak perlu menelusuri asal-usul fotografer maupun konteks peristiwa karena bukti visual hanya berfungsi sebagai pelengkap dekoratif.\n\nOleh karena itu, lolos atau tidaknya foto tersebut dari pemeriksaan ketidaksesuaian seragam dan kendaraan tidak berpengaruh terhadap keabsahan rekonstruksi sejarah selama dokumen tertulisnya masih tersedia di perpustakaan.',
    ],
    correctIndices: [2],
    explanation:
      'Prosedur verifikasi yang tepat membedakan kritik eksternal (uji keaslian fisik, bahan/teknik cetak, asal-usul, fotografer, dan perbandingan ciri seragam/kendaraan/tulisan dengan sumber sezaman) dengan kritik internal (uji kredibilitas konteks dan isi), yang menentukan sah atau tidaknya foto dipakai dalam rekonstruksi sejarah.',
  },
  {
    id: 'p2-uraian-3',
    type: 'PG',
    isAnalyticalEssay: true,
    cognitiveLevel: 'C5',
    topic: 'Syarat Peristiwa Sejarah Penting (Bab 3)',
    stimulus:
      'Sebuah desa mengadakan festival tahunan yang ramai dikunjungi warga. Pada tahun yang sama, sebuah peristiwa politik mengubah sistem pemerintahan dan berdampak pada seluruh penduduk negara.',
    question:
      'Bandingkan kedua kejadian berdasarkan jangkauan dampak, pengaruh terhadap kehidupan masyarakat, dan nilai untuk generasi berikutnya. Simpulkan kejadian mana yang lebih layak disebut peristiwa sejarah penting dan berikan alasan.',
    options: [
      'Festival tahunan desa lebih layak disebut peristiwa sejarah penting dalam skala nasional karena dihadiri secara langsung oleh warga yang merasa terhibur, sedangkan peristiwa politik hanya terjadi di gedung parlemen sehingga tidak dirasakan masyarakat akar rumput. Dalam kajian sejarah, keramaian perayaan rakyat selalu memiliki bobot historis lebih tinggi daripada perubahan struktur pemerintahan.\n\nOleh sebab itu, festival lokal tersebut harus menjadi pusat pembabakan sejarah nasional, sementara perubahan sistem pemerintahan cukup dicatat sebagai peristiwa sampingan yang kurang relevan bagi generasi berikutnya.',
      'Kedua kejadian tersebut memiliki kedudukan yang persis sama sebagai peristiwa sejarah penting nasional karena berlangsung pada tahun yang sama dan sama-sama melibatkan aktivitas manusia. Kriteria peristiwa sejarah tidak membedakan luas wilayah dampak maupun kedalaman perubahan sosial-politik selama suatu kejadian dihadiri oleh sekelompok orang.\n\nDengan demikian, sejarawan wajib menempatkan festival desa tahunan dan perubahan sistem pemerintahan negara pada bobot pengaruh yang setara dalam buku sejarah umum maupun dalam penyusunan periodisasi bangsa.',
      'Apabila dibandingkan, peristiwa politik yang mengubah sistem pemerintahan memiliki jangkauan dampak nasional karena menyentuh seluruh penduduk negara, memicu perubahan mendasar pada tatanan kekuasaan, hukum, dan kehidupan sosial-ekonomi masyarakat, serta menentukan arah perjalanan bangsa pada masa selanjutnya. Sebaliknya, festival tahunan desa bersifat rutin berulang dan dampak sosial-ekonominya terutama terbatas pada lingkup warga setempat dalam durasi singkat.\n\nBerdasarkan perbandingan tersebut, peristiwa perubahan sistem pemerintahan jauh lebih layak disebut sebagai peristiwa sejarah penting karena memenuhi syarat utama sejarah: bersifat unik/bermakna strategis, berdampak luas bagi orang banyak, mengubah arah kehidupan masyarakat, serta memiliki nilai pelajaran penting bagi generasi berikutnya. Meskipun demikian, festival desa tetap dapat dicatat dalam kajian sejarah lokal atau kebudayaan daerah sesuai lingkup dampaknya.',
      'Tidak satu pun dari kedua kejadian itu dapat dikategorikan sebagai peristiwa sejarah karena keduanya masih berlangsung pada masa yang relatif dekat dan belum melewati rentang waktu seratus tahun. Menurut syarat peristiwa sejarah, suatu kejadian hanya dapat diteliti secara ilmiah apabila seluruh pelakunya telah tiada dan meninggalkan artefak bangunan kuno.\n\nAkibatnya, baik perubahan sistem pemerintahan maupun festival desa baru layak disebut peristiwa bersejarah pada abad berikutnya, sehingga perbandingan dampak bagi masyarakat dan generasi kini dianggap belum memenuhi standar metode penelitian.',
      'Festival tahunan desa dianggap lebih bermakna untuk generasi berikutnya karena melestarikan tradisi hiburan tanpa menimbulkan konflik politik, sementara peristiwa perubahan sistem pemerintahan sebaiknya diabaikan dari penulisan sejarah karena berpotensi memicu perdebatan sudut pandang. Tugas penulisan sejarah terutama ialah menjaga keharmonisan melalui pelaporan kegiatan budaya yang seragam.\n\nKesimpulannya, peristiwa sejarah penting dinilai bukan dari besarnya perubahan sosial-politik suatu bangsa, melainkan dari ada atau tidaknya unsur pertunjukan budaya rutin yang dapat diulang setiap tahun dengan susunan acara serupa.',
    ],
    correctIndices: [2],
    explanation:
      'Sesuai pedoman penilaian, peristiwa sejarah penting memiliki jangkauan dampak luas, mengubah atau menentukan arah kehidupan masyarakat/bangsa, serta bermakna dipelajari generasi berikutnya. Perubahan sistem pemerintahan berdampak nasional dan struktural, sedangkan festival desa berdampak lokal/terbatas.',
  },
];
