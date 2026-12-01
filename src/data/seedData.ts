import { ExamPackage, ExamSettings, GlossaryCard, StudyMaterial } from '../types/nusaquest';

export const DEFAULT_EXAM_SETTINGS: ExamSettings = {
  durationMinutes: 45,
  scheduleEnabled: false,
  startTime: '07:00',
  endTime: '17:00',
  hardCutoff: false,
  shuffleOptions: true,
  questionsPerSession: 5,
  kkm: 75,
};

export const SEED_PACKAGES: ExamPackage[] = [
  {
    id: 'pkg-a',
    code: 'PKT-A',
    name: 'Paket A — Ekspedisi Maritim & Kerajaan Nusantara',
    description: 'Menguji penalaran historis C4–C6 tentang jaringan perdagangan rempah, strategi geopolitik Sriwijaya-Majapahit, dan akulturasi budaya.',
    active: true,
    questions: [
      {
        id: 'a-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Jaringan Maritim Sriwijaya',
        stimulus:
          'Catatan I-Tsing (671 M) menyebut pelabuhan Sriwijaya dipadati lebih dari seribu biksu serta kapal niaga dari Persia, India, dan Tiongkok yang menunggu perubahan angin muson selama beberapa bulan.',
        question:
          'Berdasarkan analisis catatan I-Tsing tersebut, faktor utama yang memungkinkan Sriwijaya menjaga stabilitas ekonomi sekaligus menjadi pusat keilmuan adalah...',
        options: [
          'Penguasaan armada laut untuk memungut bea pelabuhan sekaligus menjamin keamanan kapal asing yang singgah',
          'Penutupan akses perdagangan bagi pedagang Tiongkok agar monopoli rempah dipegang oleh penguasa lokal',
          'Pemindahan ibu kota ke pedalaman Sumatra agar terhindar dari badai angin muson barat daya',
          'Penggantian seluruh mata uang logam asing dengan sistem barter hasil pertanian dataran tinggi',
          'Kewajiban setiap kapal asing untuk menyerahkan setengah muatannya kepada kerajaan tanpa kompensasi',
        ],
        correctIndices: [0],
        explanation:
          'Sriwijaya memanfaatkan posisi strategis di Selat Malaka dan pola angin muson. Dengan menjaga keamanan laut (melalui aliansi orang laut) dan menyediakan fasilitas pelabuhan, kapal niaga bersedia membayar cukai yang menopang ekonomi serta sponsor pusat keilmuan Buddha.',
      },
      {
        id: 'a-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Tata Kelola Agraris-Maritim Majapahit',
        stimulus:
          'Prasasti Canggu (1358 M) memuat daftar puluhan desa tambangan (penyeberangan sungai) di sepanjang Sungai Brantas dan Bengawan Solo yang dibebaskan dari pajak tertentu oleh Raja Hayam Wuruk.',
        question:
          'Evaluasilah dua tujuan strategis kebijakan pembebasan pajak bagi desa-desa penyeberangan sungai pada masa Majapahit!',
        options: [
          'Mempercepat arus distribusi komoditas pangan dari pedalaman agraris menuju pelabuhan pesisir utara Jawa',
          'Memastikan pemeliharaan infrastruktur perahu tambang dan kelancaran mobilitas aparat pemerintahan',
          'Menghapus seluruh peran pelabuhan maritim Tuban dan Gresik dalam perdagangan antarpulau',
          'Memaksa penduduk pesisir untuk bermigrasi ke wilayah pegunungan sekitar Trowulan',
          'Menghentikan penggunaan jalur sungai sebagai sarana transportasi militer kerajaan',
        ],
        correctIndices: [0, 1],
        explanation:
          'Majapahit memadukan kekuatan agraris pedalaman dan maritim pesisir. Status sima/keringanan pajak bagi desa tambangan menjamin kelancaran logistik ekonomi dan komunikasi administratif sepanjang Brantas dan Bengawan Solo.',
      },
      {
        id: 'a-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Akulturasi Islam Nusantara',
        stimulus:
          'Menara Masjid Kudus dibangun dengan bata merah berundak menyerupai bangunan candi gaya Jawa Timur, sedangkan dakwah Sunan Kalijaga memanfaatkan pertunjukan wayang kulit dan tembang macapat.',
        question:
          'Pernyataan: Strategi dakwah akulturatif para wali menyebabkan ketegangan budaya yang memaksa masyarakat meninggalkan seluruh tradisi seni lokal sebelum memeluk Islam.',
        options: ['Benar', 'Salah'],
        correctIndices: [1],
        explanation:
          'Pernyataan SALAH. Justru pendekatan akulturatif merangkul simbol arsitektur dan seni pertunjukan lokal yang sudah akrab di masyarakat sehingga proses islamisasi berlangsung damai dan bertahap.',
      },
      {
        id: 'a-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Perbandingan Jalur Rempah',
        stimulus:
          'Pada abad ke-16, Malaka jatuh ke tangan Portugis (1511), namun alih-alih melemah, perdagangan di Aceh, Banten, dan Makassar justru meningkat pesat.',
        question:
          'Sintesis terbaik yang menjelaskan fenomena pergeseran jaringan perdagangan pasca-1511 tersebut adalah...',
        options: [
          'Pedagang muslim dan lokal mengalihkan rute pelayaran melalui pesisir barat Sumatra dan Selat Sunda untuk menghindari monopoli Portugis',
          'Portugis sengaja menghancurkan pelabuhan Malaka dan memindahkan seluruh gudang rempahnya ke Kesultanan Aceh',
          'Kesultanan Banten dan Makassar menghentikan ekspor lada serta cengkih sehingga harga komoditas turun drastis',
          'Jalur perdagangan laut berhenti total dan digantikan oleh jalur darat melintasi pegunungan tengah Kalimantan',
          'Seluruh kerajaan Nusantara menandatangani perjanjian dagang eksklusif di bawah komando langsung Lisboa',
        ],
        correctIndices: [0],
        explanation:
          'Jatuhnya Malaka tidak mematikan perdagangan Nusantara; para saudagar justru membentuk jalur alternatif (Selat Sunda, pesisir barat Sumatra, dan pelabuhan bebas Makassar) sehingga pusat-pusat niaga baru berkembang pesat.',
      },
      {
        id: 'a-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Kolonialisme & Perlawanan Lokal',
        stimulus:
          'VOC menerapkan kebijakan Pelayaran Hongi (Hongitochten) dan Ekstirpasi di Maluku pada abad ke-17 untuk mengendalikan pasokan cengkih dan pala di pasar Eropa.',
        question:
          'Tentukan dua dampak ekologis-sosial langsung dari kebijakan Ekstirpasi VOC terhadap masyarakat Maluku!',
        options: [
          'Hilangnya sumber penghidupan utama petani akibat penebangan pohon cengkih di luar pulau yang ditetapkan VOC',
          'Menurunnya kesejahteraan rakyat yang memicu perlawanan bersenjata seperti perlawanan rakyat Hitu dan Nuku',
          'Meningkatnya kebebasan petani Maluku menjual hasil panen ke pedagang Inggris dan Tiongkok secara terbuka',
          'Terjadinya pemerataan kepemilikan lahan perkebunan bagi seluruh penduduk lokal di Kepulauan Banda',
          'Berubahnya sistem tanam paksa menjadi sistem upah buruh industri modern pada abad ke-17',
        ],
        correctIndices: [0, 1],
        explanation:
          'Ekstirpasi memusnahkan tanaman rempah berlebih demi menjaga harga tinggi di Eropa, yang langsung merampas mata pencaharian rakyat Maluku dan memicu gelombang perlawanan panjang.',
      },
    ],
  },
  {
    id: 'pkg-b',
    code: 'PKT-B',
    name: 'Paket B — Pergerakan Nasional & Jalan Kemerdekaan',
    description: 'Menguji evaluasi kritis C4–C6 mengenai lahirnya kesadaran kebangsaan, diplomasi proklamasi, hingga konsolidasi negara pasca-1945.',
    active: true,
    questions: [
      {
        id: 'b-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Transformasi Perjuangan Abad ke-20',
        stimulus:
          'Sebelum tahun 1908, perlawanan Diponegoro, Imam Bonjol, dan Pattimura mampu menggentarkan Belanda, namun rata-rata berakhir ketika pemimpin utamanya ditangkap atau diasingkan.',
        question:
          'Perubahan mendasar pada organisasi pergerakan nasional pasca-1908 yang mengatasi kelemahan perlawanan abad ke-19 adalah...',
        options: [
          'Pengorganisasian modern berbasis ideologi kebangsaan, kaderisasi kolektif, pers, dan kesadaran lintas daerah',
          'Penggunaan senjata api modern yang diproduksi massal oleh perkumpulan pelajar STOVIA di Batavia',
          'Penolakan terhadap seluruh bentuk pendidikan formal dan komunikasi tertulis dalam bahasa Melayu',
          'Pemusatan komando perjuangan di bawah satu sultan tunggal yang memimpin seluruh wilayah Hindia Belanda',
          'Penghapusan seluruh taktik diplomasi dan pergantian total menjadi perang gerilya di ibu kota kolonial',
        ],
        correctIndices: [0],
        explanation:
          'Organisasi modern tidak bergantung pada karisma satu tokoh kedaerahan saja, melainkan membangun kesadaran nasional melalui pers, pendidikan, dan struktur organisasi yang berkelanjutan.',
      },
      {
        id: 'b-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Peristiwa Rengasdengklok & Proklamasi',
        stimulus:
          'Mengetahui Jepang menyerah kepada Sekutu pada 14–15 Agustus 1945, golongan muda mendesak Soekarno-Hatta segera memproklamasikan kemerdekaan tanpa menunggu sidang PPKI.',
        question:
          'Pilih dua alasan politik yang mendasari urgensi sikap golongan muda dalam peristiwa Rengasdengklok!',
        options: [
          'Mencegah kesan bahwa kemerdekaan Indonesia merupakan hadiah dari pemerintah militer Jepang',
          'Memanfaatkan kekosongan kekuasaan (vacuum of power) sebelum pasukan Sekutu mendarat di Indonesia',
          'Meminta bantuan logistik militer dari pasukan Sekutu untuk melucuti senjata tentara Jepang',
          'Membubarkan BPUPKI agar dasar negara dapat disusun ulang oleh parlemen Belanda',
          'Menunda penyusunan undang-undang dasar hingga konferensi internasional di Eropa selesai',
        ],
        correctIndices: [0, 1],
        explanation:
          'Golongan muda khawatir proklamasi lewat PPKI akan dipandang Sekutu sebagai boneka Jepang, serta melihat momentum vacuum of power yang sangat sempit sebelum kedatangan Sekutu.',
      },
      {
        id: 'b-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Serangan Umum 1 Maret 1949',
        stimulus:
          'Setelah Agresi Militer Belanda II menduduki Yogyakarta dan menawan pimpinan RI, Belanda menyebarkan propaganda di PBB bahwa Republik Indonesia dan TNI sudah tidak ada lagi.',
        question:
          'Pernyataan: Serangan Umum 1 Maret 1949 di Yogyakarta terutama bertujuan membuktikan kepada dunia internasional dan PBB bahwa TNI serta Republik Indonesia masih eksis dan berdaulat.',
        options: ['Benar', 'Salah'],
        correctIndices: [0],
        explanation:
          'Pernyataan BENAR. Penguasaan Yogyakarta selama sekitar 6 jam menggagalkan propaganda Belanda di forum internasional dan memperkuat posisi tawar Indonesia menuju Perjanjian Roem-Royen.',
      },
      {
        id: 'b-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Politik Bebas Aktif & KAA 1955',
        stimulus:
          'Di tengah ketegangan Perang Dingin antara Blok Barat (AS) dan Blok Timur (Uni Soviet), Indonesia memprakarsai Konferensi Asia-Afrika di Bandung pada tahun 1955.',
        question:
          'Bagaimana peran strategis Dasasila Bandung bagi konstelasi geopolitik negara-negara berkembang saat itu?',
        options: [
          'Membentuk solidaritas moral anti-kolonialisme dan ruang non-blok yang menolak campur tangan pakta militer adidaya',
          'Menggabungkan seluruh negara Asia dan Afrika ke dalam satu aliansi militer bersenjata di bawah Uni Soviet',
          'Mengharuskan negara peserta memutus seluruh hubungan dagang dengan negara-negara di benua Eropa',
          'Menetapkan mata uang tunggal Asia-Afrika untuk menggantikan dolar Amerika dalam satu dekade',
          'Menyerahkan penyelesaian sengketa perbatasan Asia Tenggara sepenuhnya kepada Dewan Keamanan NATO',
        ],
        correctIndices: [0],
        explanation:
          'Dasasila Bandung menegaskan prinsip penghormatan kedaulatan, anti-kolonialisme, dan perdamaian dunia yang menjadi fondasi Gerakan Non-Blok di tengah rivalitas Perang Dingin.',
      },
      {
        id: 'b-5',
        type: 'PG',
        cognitiveLevel: 'C5',
        topic: 'Integrasi Bangsa & Deklarasi Djuanda',
        stimulus:
          'Sebelum 1957, lebar laut teritorial Indonesia mengacu pada Ordonansi 1939 yaitu hanya 3 mil dari garis pantai tiap pulau, sehingga terdapat perairan bebas internasional di antara pulau-pulau Indonesia.',
        question:
          'Dampak paling krusial Deklarasi Djuanda 13 Desember 1957 yang diperjuangkan hingga UNCLOS 1982 terhadap kedaulatan Indonesia adalah...',
        options: [
          'Laut di antara pulau-pulau bukan lagi pemisah berstatus laut bebas, melainkan perairan kepulauan pemersatu wilayah NKRI',
          'Indonesia melepaskan hak pengelolaan atas selat-selat strategis agar dapat dijaga oleh armada asing',
          'Luas daratan Indonesia bertambah dua kali lipat karena pengeringan perairan dangkal di Laut Jawa',
          'Kapal nelayan lokal dilarang melintasi perairan antarpulau tanpa izin khusus dari negara tetangga',
          'Batas teritorial laut dipersempit menjadi 1 mil laut demi mempermudah pelayaran bebas kapal perang asing',
        ],
        correctIndices: [0],
        explanation:
          'Konsep Wawasan Nusantara melalui Deklarasi Djuanda menyatukan daratan dan perairan di antaranya sebagai satu kesatuan wilayah negara kepulauan (Archipelagic State) yang utuh.',
      },
    ],
  },
  {
    id: 'pkg-c',
    code: 'PKT-C',
    name: 'Paket C — Dinamika Demokrasi & Geopolitik Kontemporer',
    description: 'Menguji analisis komparatif C4–C6 seputar sistem pemerintahan Demokrasi Parlementer, Orde Baru, Reformasi, hingga peran Indonesia di kancah global.',
    active: true,
    questions: [
      {
        id: 'c-1',
        type: 'PG',
        cognitiveLevel: 'C4',
        topic: 'Dinamika Demokrasi Parlementer 1950–1959',
        stimulus:
          'Selama periode 1950–1959 terjadi tujuh kali pergantian kabinet dalam waktu kurang dari sembilan tahun, mulai dari Kabinet Natsir hingga Kabinet Djuanda.',
        question:
          'Mengapa tingginya frekuensi pergantian kabinet tersebut menghambat realisasi program pembangunan ekonomi jangka panjang?',
        options: [
          'Kabinet sering jatuh akibat mosi tidak percaya koalisi multipartai di parlemen sebelum program kerjanya berjalan tuntas',
          'Konstitusi UUDS 1950 melarang pemerintah menyusun anggaran pendapatan dan belanja negara tahunan',
          'Presiden memiliki hak prerogatif untuk membubarkan kabinet setiap enam bulan sekali secara otomatis',
          'Tidak ada satu pun partai politik yang bersedia mengikuti Pemilihan Umum pertama pada tahun 1955',
          'Seluruh proyek pembangunan infrastruktur diserahkan kepada pemerintah daerah tanpa koordinasi pusat',
        ],
        correctIndices: [0],
        explanation:
          'Fragmentasi koalisi multipartai di DPR membuat kabinet sangat rentan terhadap mosi tidak percaya, sehingga usia kabinet singkat dan kebijakan ekonomi tidak berkesinambungan.',
      },
      {
        id: 'c-2',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Transisi Reformasi 1998',
        stimulus:
          'Krisis moneter 1997–1998 yang disertai tuntutan pemberantasan KKN (Korupsi, Kolusi, dan Nepotisme) mendorong lahirnya Era Reformasi dan amandemen UUD 1945.',
        question:
          'Pilih dua perubahan ketatanegaraan paling fundamental hasil Amandemen UUD 1945 pada era Reformasi!',
        options: [
          'Pembatasan masa jabatan Presiden dan Wakil Presiden maksimal dua periode melalui pemilihan langsung oleh rakyat',
          'Penguatan sistem checks and balances termasuk pembentukan Mahkamah Konstitusi serta penghapusan dwifungsi ABRI',
          'Pengangkatan Presiden seumur hidup oleh Majelis Permusyawaratan Rakyat Sementara',
          'Penghapusan Dewan Perwakilan Daerah dan pemusatan anggaran sepenuhnya tanpa otonomi daerah',
          'Penetapan sistem satu partai politik resmi untuk menstabilkan perekonomian nasional',
        ],
        correctIndices: [0, 1],
        explanation:
          'Amandemen UUD 1945 membatasi kekuasaan eksekutif (maksimal 2 periode, dipilih langsung), menata ulang kelembagaan negara dengan MK, serta memisahkan TNI dan Polri dari politik praktis.',
      },
      {
        id: 'c-3',
        type: 'BS',
        cognitiveLevel: 'C4',
        topic: 'Revolusi Hijau di Indonesia',
        stimulus:
          'Program Bimas dan Inmas pada masa Orde Baru mendorong intensifikasi pertanian melalui penggunaan bibit unggul, pupuk kimia, irigasi, dan pestisida hingga Indonesia mencapai swasembada beras pada 1984.',
        question:
          'Pernyataan: Keberhasilan Revolusi Hijau pada 1984 dicapai tanpa menimbulkan tantangan ekologis seperti ketergantungan pada pupuk kimia maupun penurunan keanekaragaman varietas padi lokal.',
        options: ['Benar', 'Salah'],
        correctIndices: [1],
        explanation:
          'Pernyataan SALAH. Meskipun berhasil meningkatkan produksi beras secara drastis, penggunaan input kimia intensif dan varietas seragam juga memunculkan ketergantungan pupuk serta menyusutnya varietas lokal.',
      },
      {
        id: 'c-4',
        type: 'PG',
        cognitiveLevel: 'C6',
        topic: 'Historiografi & Kritik Sumber',
        stimulus:
          'Seorang peneliti menemukan dua dokumen tentang peristiwa 1945: (1) Surat kabar terbitan Agustus 1945 di Jakarta, dan (2) Buku memoar seorang tokoh yang ditulis pada tahun 1985.',
        question:
          'Dalam metodologi kritik sumber sejarah (verifikasi), bagaimana seharusnya peneliti memperlakukan kedua sumber tersebut?',
        options: [
          'Menempatkan surat kabar 1945 sebagai sumber primer sezaman sambil menguji bias ingatan dan kepentingan retrospektif pada memoar 1985',
          'Mengabaikan surat kabar 1945 karena cetakannya usang dan menjadikan memoar 1985 sebagai satu-satunya kebenaran mutlak',
          'Menganggap kedua sumber memiliki tingkat keandalan identik tanpa perlu melakukan koroborasi silang',
          'Mengubah isi surat kabar 1945 agar sesuai dengan alur cerita yang tertulis dalam buku memoar 1985',
          'Menolak kedua dokumen tertulis tersebut dan hanya menggunakan cerita fiksi modern sebagai sumber sejarah',
        ],
        correctIndices: [0],
        explanation:
          'Sumber sezaman (primer) lebih dekat dengan waktu kejadian, sedangkan memoar yang ditulis 40 tahun kemudian rentan mengalami distorsi memori atau pembelaan diri sehingga wajib dikritik dan diuji silang.',
      },
      {
        id: 'c-5',
        type: 'PGK',
        cognitiveLevel: 'C5',
        topic: 'Peran Indonesia di ASEAN & Perdamaian Dunia',
        stimulus:
          'Indonesia secara konsisten mengirimkan Kontingen Garuda dalam misi pemeliharaan perdamaian PBB sejak 1957 serta memfasilitasi perundingan damai di kawasan Asia Tenggara.',
        question:
          'Manakah dua prinsip konstitusional dan diplomatik yang tercermin dari keterlibatan aktif Indonesia tersebut?',
        options: [
          'Amanat Pembukaan UUD 1945 untuk ikut melaksanakan ketertiban dunia berdasarkan kemerdekaan dan perdamaian abadi',
          'Penerapan politik luar negeri bebas aktif melalui mediasi konflik dan misi kemanusiaan multilateral',
          'Pembentukan pangkalan militer permanen Indonesia untuk mengintervensi urusan dalam negeri negara lain',
          'Penolakan terhadap kerja sama regional ASEAN demi mengutamakan isolasi ekonomi nasional',
          'Kewajiban seluruh negara Asia Tenggara mengikuti sistem pemerintahan presidensial Indonesia',
        ],
        correctIndices: [0, 1],
        explanation:
          'Kontingen Garuda dan diplomasi perdamaian ASEAN mencerminkan amanat konstitusi dalam Pembukaan UUD 1945 alinea ke-4 serta prinsip politik luar negeri bebas aktif.',
      },
    ],
  },
];

export const SEED_MATERIALS: StudyMaterial[] = [
  {
    id: 'mat-1',
    title: 'Modul Ekspedisi: Jaringan Maritim & Kolonialisme Nusantara',
    category: 'Materi',
    description:
      'Ringkasan konseptual dan analisis sebab-akibat jalur rempah, strategi Sriwijaya-Majapahit, hingga perlawanan terhadap monopoli dagang.',
    documentType: 'html',
    htmlContent: `<h3>Jaringan Maritim & Jalur Rempah Nusantara</h3>
<p>Kepulauan Nusantara sejak awal abad Masehi berada pada persimpangan jalur pelayaran dunia antara India dan Tiongkok. Pola angin muson menjadikan Selat Malaka dan Laut Jawa sebagai titik temu kapal niaga.</p>
<ul>
  <li><strong>Sriwijaya (Abad VII–XI):</strong> Mengendalikan selat strategis, membangun aliansi dengan masyarakat maritim, dan menjadi pusat studi agama Buddha internasional.</li>
  <li><strong>Majapahit (Abad XIII–XV):</strong> Memadukan surplus agraris pedalaman Sungai Brantas dengan pelabuhan dagang pesisir utara Jawa (Tuban, Gresik, Surabaya).</li>
  <li><strong>Pergeseran Pasca-1511:</strong> Jatuhnya Malaka ke Portugis mendorong tumbuh suburnya Aceh, Banten, Demak, dan Makassar sebagai simpul niaga alternatif.</li>
</ul>`,
    chapters: [
      {
        id: 'ch-1-1',
        title: 'Bab 1: Geopolitik Selat Malaka & Angin Muson',
        summary:
          'Mengapa kerajaan maritim mampu memungut bea pelabuhan tanpa kehilangan daya tarik bagi saudagar asing? Kuncinya terletak pada jaminan keamanan jalur pelayaran dan infrastruktur transit saat menunggu perubahan musim angin.',
        keyPoints: [
          'Catatan I-Tsing (671 M) membuktikan peran ganda Sriwijaya: pusat niaga & pusat keilmuan.',
          'Aliansi dengan penguasa laut menjaga stabilitas keamanan dari perompakan.',
          'Komoditas unggulan Nusantara meliputi lada, kapur barus, pala, dan cengkih.',
        ],
      },
      {
        id: 'ch-1-2',
        title: 'Bab 2: Monopoli VOC & Gelombang Perlawanan',
        summary:
          'Memasuki abad ke-17, VOC menerapkan sistem monopoli ketat seperti Pelayaran Hongi dan Ekstirpasi yang memicu perlawanan terorganisasi di berbagai wilayah Nusantara.',
        keyPoints: [
          'Ekstirpasi: penebangan pohon rempah berlebih untuk menjaga harga pasar Eropa.',
          'Hongitochten: patroli bersenjata untuk mengawasi pelanggaran monopoli di Maluku.',
          'Pergeseran jalur pasca-1511 membuktikan resiliensi jaringan niaga lokal.',
        ],
      },
    ],
    createdAt: '2026-01-15T08:00:00.000Z',
  },
  {
    id: 'mat-2',
    title: 'Kisi-Kisi Resmi TKA HOTS (Level C4–C6)',
    category: 'Kisi-Kisi',
    description:
      'Pemetaan indikator soal Tes Kemampuan Akademik berbasis stimulus historis, perbandingan sumber primer-sekunder, dan penalaran kritis.',
    documentType: 'html',
    htmlContent: `<h3>Peta Kisi-Kisi Soal TKA HOTS</h3>
<p>Ujian NusaQuest TKA mengukur kemampuan berpikir tingkat tinggi melalui tiga tipe soal: Pilihan Ganda (PG), Pilihan Ganda Kompleks (PGK), dan Benar/Salah (BS).</p>
<ul>
  <li><strong>C4 (Menganalisis):</strong> Mengurai hubungan sebab-akibat peristiwa sejarah dari teks stimulus atau tabel data.</li>
  <li><strong>C5 (Mengevaluasi):</strong> Menilai dampak kebijakan, efektivitas strategi perjuangan, atau validitas argumen.</li>
  <li><strong>C6 (Mencipta / Mensintesis):</strong> Merumuskan kesimpulan komparatif lintas periode serta kritik keandalan sumber.</li>
</ul>`,
    chapters: [
      {
        id: 'ch-2-1',
        title: 'Indikator 1: Analisis Sumber & Periodisasi (C4)',
        summary:
          'Siswa mampu membedakan sumber primer sezaman dan sumber sekunder serta menganalisis keterkaitan faktor geografis terhadap dinamika sosial-politik.',
        keyPoints: [
          'Perhatikan tahun pembuatan sumber pada stimulus soal.',
          'Identifikasi hubungan kausalitas (bukan sekadar hafalan tahun).',
          'Waspadai pernyataan pengecoh yang bertolak belakang dengan fakta stimulus.',
        ],
      },
      {
        id: 'ch-2-2',
        title: 'Indikator 2: Evaluasi Kebijakan & Diplomasi (C5–C6)',
        summary:
          'Siswa mengevaluasi dampak Perjanjian Linggarjati, Serangan Umum 1 Maret, Deklarasi Djuanda, hingga Reformasi 1998 secara komprehensif.',
        keyPoints: [
          'Untuk soal PGK, pastikan seluruh opsi yang dipilih relevan dengan konteks pertanyaan.',
          'Untuk soal Benar/Salah, uji setiap klausa pernyataan terhadap fakta historis.',
          'Target ketuntasan belajar (KKM) ditetapkan pada nilai minimal 75.',
        ],
      },
    ],
    createdAt: '2026-01-16T08:00:00.000Z',
  },
  {
    id: 'mat-3',
    title: 'Ringkasan Ekspedisi: Pergerakan Nasional hingga Reformasi',
    category: 'Materi',
    description:
      'Garis waktu kritis transformasi gerakan kebangsaan dari organisasi modern 1908, Proklamasi 1945, Demokrasi Parlementer, hingga era Reformasi.',
    documentType: 'html',
    htmlContent: `<h3>Dari Kebangkitan Nasional ke Reformasi Konstitusi</h3>
<p>Tonggak 1908 menandai pergeseran dari perlawanan bersenjata kedaerahan menuju organisasi modern yang mengandalkan pers, pendidikan, dan solidaritas nasional.</p>
<ul>
  <li><strong>1928:</strong> Sumpah Pemuda menyatukan identitas bahasa dan tanah air lintas daerah.</li>
  <li><strong>1945–1949:</strong> Kombinasi perjuangan bersenjata dan diplomasi mempertahankan pengakuan kedaulatan RI.</li>
  <li><strong>1955–1957:</strong> KAA Bandung menegaskan politik bebas aktif; Deklarasi Djuanda menyatukan laut kepulauan NKRI.</li>
  <li><strong>1998–2002:</strong> Amandemen UUD 1945 memperkuat checks and balances dan pemilihan presiden langsung.</li>
</ul>`,
    chapters: [
      {
        id: 'ch-3-1',
        title: 'Bab 1: Pergerakan Modern & Sumpah Pemuda',
        summary:
          'Mengapa organisasi seperti Budi Utomo, Sarekat Islam, dan Perhimpunan Indonesia lebih tahan terhadap penangkapan tokoh dibanding perlawanan abad ke-19?',
        keyPoints: [
          'Memiliki sistem kaderisasi dan struktur organisasi kolektif.',
          'Media cetak menyebarluaskan gagasan kebangsaan secara luas.',
          'Sumpah Pemuda 1928 menanggalkan sekat etnis dan kedaerahan.',
        ],
      },
      {
        id: 'ch-3-2',
        title: 'Bab 2: Kedaulatan NKRI & Konsolidasi Demokrasi',
        summary:
          'Memahami bagaimana Deklarasi Djuanda mengubah wajah peta kedaulatan laut Indonesia dan bagaimana Amandemen UUD 1945 menata ulang sistem pemerintahan.',
        keyPoints: [
          'Deklarasi Djuanda 1957 diakui secara internasional melalui UNCLOS 1982.',
          'Demokrasi Parlementer 1950–1959 diwarnai koalisi multipartai yang dinamis.',
          'Reformasi 1998 membatasi masa jabatan eksekutif dan menegakkan otonomi daerah.',
        ],
      },
    ],
    createdAt: '2026-01-17T08:00:00.000Z',
  },
];

export const SEED_GLOSSARY: GlossaryCard[] = [
  {
    id: 'gl-1',
    term: 'Angin Muson & Pelabuhan Transit',
    era: 'Era Kerajaan Maritim',
    summary:
      'Pola angin musiman di Samudra Hindia dan Laut Tiongkok Selatan yang membuat kapal dagang harus singgah berbulan-bulan di pelabuhan Nusantara.',
    significance:
      'Menjadikan Sriwijaya dan bandar pesisir lainnya sebagai simpul pertemuan ekonomi, budaya, dan keilmuan global.',
  },
  {
    id: 'gl-2',
    term: 'Ekstirpasi & Pelayaran Hongi',
    era: 'Era Kolonialisme VOC',
    summary:
      'Kebijakan pemusnahan tanaman rempah berlebih dan patroli bersenjata perahu kora-kora di Maluku untuk mempertahankan monopoli harga.',
    significance:
      'Menghancurkan ekonomi petani lokal dan memicu gelombang perlawanan rakyat di Kepulauan Maluku.',
  },
  {
    id: 'gl-3',
    term: 'Vacuum of Power (Agustus 1945)',
    era: 'Proklamasi Kemerdekaan',
    summary:
      'Kekosongan kekuasaan politik-militer setelah Jepang menyerah kepada Sekutu pada 15 Agustus 1945 sebelum pasukan Sekutu tiba di Nusantara.',
    significance:
      'Dimanfaatkan secara cepat oleh golongan muda dan Soekarno-Hatta untuk memproklamasikan kemerdekaan secara mandiri.',
  },
  {
    id: 'gl-4',
    term: 'Dasasila Bandung (1955)',
    era: 'Geopolitik Perang Dingin',
    summary:
      'Sepuluh prinsip dasar perdamaian, penghormatan kedaulatan, dan anti-kolonialisme yang lahir dari Konferensi Asia-Afrika di Bandung.',
    significance:
      'Menjadi pijakan lahirnya Gerakan Non-Blok dan memperkuat posisi diplomasi bebas aktif Indonesia.',
  },
  {
    id: 'gl-5',
    term: 'Deklarasi Djuanda (1957)',
    era: 'Wawasan Nusantara',
    summary:
      'Pernyataan bahwa laut di sekitar, di antara, dan yang menghubungkan pulau-pulau Indonesia merupakan bagian tak terpisahkan dari wilayah NKRI.',
    significance:
      'Menghapus status laut bebas di tengah kepulauan Nusantara dan diakui dunia dalam Konvensi Hukum Laut PBB (UNCLOS 1982).',
  },
  {
    id: 'gl-6',
    term: 'Kritik Sumber (Verifikasi Sejarah)',
    era: 'Metodologi Sejarah',
    summary:
      'Tahap pengujian keaslian fisik (kritik ekstern) dan kredibilitas isi/kesaksian (kritik intern) terhadap sumber sejarah primer maupun sekunder.',
    significance:
      'Mencegah anakronisme dan bias kepentingan dalam menyusun rekonstruksi peristiwa sejarah yang objektif.',
  },
];
