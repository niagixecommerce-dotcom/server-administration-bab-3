/* ==========================================================================
   LinuxLab Bab 3 — Bank Soalan Latihan, Situasi, Makmal CLI & Nota
   Sumber: 3.0 Linux Filesystem Management (Siti Fartimah Binti Mohamed Yusop)
   ========================================================================== */

const TOPICS = [
  {
    id: 'gui-xwin',
    title: 'GUI & X Windows',
    clo: 'CLO 3',
    slides: 'Slaid 2–6',
    desc: 'Kelebihan/kekurangan GUI, konsep X Windows, serta 4 jenis Window Manager (Stacking, Tiling, Virtual, Compositing).'
  },
  {
    id: 'desktop-env',
    title: 'Desktop Environment (KDE vs GNOME)',
    clo: 'CLO 3',
    slides: 'Slaid 7–11',
    desc: 'Perbandingan KDE (Kubuntu) dan GNOME (Ubuntu) dari segi Default Look, Menu Navigation, File Browser Preferences dan Change Mode.'
  },
  {
    id: 'open-apps',
    title: 'Aplikasi Open Source Linux',
    clo: 'CLO 3',
    slides: 'Slaid 12–14',
    desc: 'Kategori dan contoh perisian sumber terbuka: Office, Web, E-mail, Graphical Editor dan Entertainment.'
  },
  {
    id: 'fhs-dev',
    title: 'FHS & Device Files (/dev)',
    clo: 'CLO 2',
    slides: 'Slaid 15–23',
    desc: 'File System Hierarchy Standard, direktori root (/), Linux Foundation, /dev/random, nombor major/minor, /dev/sdb6, character & block devices.'
  },
  {
    id: 'filesystems',
    title: 'Sistem Fail Linux (Ext2, Ext3, ReiserFS)',
    clo: 'CLO 2',
    slides: 'Slaid 24–28',
    desc: 'Struktur blok data & inode dalam Ext2, kelebihan journaling dalam Ext3, serta ReiserFS (Namesys / Hans Reiser).'
  },
  {
    id: 'cli-commands',
    title: 'Arahan Asas CLI & Nautilus',
    clo: 'CLO 2',
    slides: 'Slaid 29–47',
    desc: 'Pengurusan direktori & fail: cd, ls, pwd, touch (atime/mtime/ctime), cat/tac/less/head/tail, cp, mv, mkdir, Nautilus, rm & rmdir.'
  }
];

/* --------------------------------------------------------------------------
   1. SOALAN LATIHAN (42 Soalan Pelbagai Format: MCQ, Benar/Salah, Isi Tempat Kosong)
   -------------------------------------------------------------------------- */
const PRACTICE_QUESTIONS = [
  // --- TOPIK 1: GUI & X WINDOWS ---
  {
    id: 'p1',
    topic: 'gui-xwin',
    type: 'mcq',
    slide: 'Slaid 3',
    question: 'Manakah antara berikut merupakan KELEBIHAN memasang antaramuka GUI dalam Linux?',
    options: [
      'Membolehkan pengguna menggunakan flag baris arahan yang sangat spesifik',
      'Tidak memerlukan pengguna menghafal kod baris arahan (command line) tertentu',
      'Memudahkan proses troubleshooting kerana semua proses latar belakang terpapar',
      'Membolehkan pengguna menyemak sejarah arahan terdahulu jika tersilap taip'
    ],
    answer: 1,
    explanation: 'Antara kelebihan GUI ialah navigasi mudah, pengurusan tugasan lebih senang, mesra mata/pengguna, tidak perlu menghafal arahan CLI, dan menyembunyikan butiran teknikal daripada pengguna umum.'
  },
  {
    id: 'p2',
    topic: 'gui-xwin',
    type: 'mcq',
    slide: 'Slaid 3',
    question: 'Mengapakah antaramuka GUI dianggap lebih sukar untuk melakukan penyelesaian masalah (troubleshooting) berbanding CLI?',
    options: [
      'GUI tidak menyokong sistem fail Ext3',
      'GUI menyembunyikan proses baris arahan (command line processes) sehingga pengguna tidak dapat melihat keseluruhan proses',
      'GUI hanya berfungsi dengan protokol Telnet sahaja',
      'GUI tidak mempunyai menu navigasi fail'
    ],
    answer: 1,
    explanation: 'Menurut Slaid 3, GUI menyembunyikan proses baris arahan ("GUI hide command line processes"), menyebabkan pengguna kehilangan keupayaan melihat segala proses yang berlaku lalu menyukarkan troubleshooting.'
  },
  {
    id: 'p3',
    topic: 'gui-xwin',
    type: 'mcq',
    slide: 'Slaid 4',
    question: 'Secara konsepnya, X Windows sering digambarkan sebagai versi grafik bagi protokol apa?',
    options: ['FTP', 'SMTP', 'Telnet', 'DHCP'],
    answer: 2,
    explanation: 'X Windows berasaskan protokol rangkaian yang membolehkan atur cara berjalan pada satu komputer tetapi dipaparkan pada komputer lain — secara konsepnya ia adalah versi grafik bagi Telnet.'
  },
  {
    id: 'p4',
    topic: 'gui-xwin',
    type: 'mcq',
    slide: 'Slaid 5',
    question: 'Jenis X Windows manakah yang menyusun skrin kepada bingkai-bingkai yang TIDAK bertindih (mutually non-overlapping frames)?',
    options: [
      'Stacking window managers',
      'Tiling window managers',
      'Virtual window managers',
      'Compositing window managers'
    ],
    answer: 1,
    explanation: 'Tiling window manager membahagikan skrin kepada bingkai yang saling tidak bertindih (mutually non-overlapping frames), berbeza dengan stacking yang melukis tetingkap satu demi satu secara bertindih.'
  },
  {
    id: 'p5',
    topic: 'gui-xwin',
    type: 'mcq',
    slide: 'Slaid 5',
    question: 'Window manager manakah yang menggunakan skrin maya dengan resolusi yang boleh melebihi resolusi monitor fizikal, menyerupai desktop maya 2D dengan viewport?',
    options: [
      'Stacking window managers',
      'Tiling window managers',
      'Virtual window managers',
      'Compositing window managers'
    ],
    answer: 2,
    explanation: 'Virtual window manager menggunakan skrin maya (virtual screens) yang resolusinya boleh melebihi resolusi monitor/display adapter, menyerupai desktop maya dua dimensi dengan viewport.'
  },
  {
    id: 'p6',
    topic: 'gui-xwin',
    type: 'tf',
    slide: 'Slaid 5–6',
    question: 'Compositing window manager kelihatan serupa dengan stacking window manager dari sudut pandangan pengguna, manakala stacking window manager merupakan pendekatan tradisional.',
    options: ['Benar', 'Salah'],
    answer: 0,
    explanation: 'Benar! Slaid 5 menyatakan stacking window manager ialah pendekatan tradisional yang merender tetingkap satu demi satu pada koordinat tertentu, dan Slaid 6 menyatakan compositing window manager kelihatan serupa dengannya kepada pengguna.'
  },

  // --- TOPIK 2: DESKTOP ENVIRONMENT (KDE vs GNOME) ---
  {
    id: 'p7',
    topic: 'desktop-env',
    type: 'mcq',
    slide: 'Slaid 7',
    question: 'Apakah warna tema lalai (default look) dan bilangan bar alat (toolbar) bagi KDE (Kubuntu)?',
    options: [
      'Kelabu gelap & ungu; dua bar alat (atas dan bawah)',
      'Biru & kelabu; satu bar alat di bahagian bawah skrin',
      'Hitam & hijau; dua bar alat di kiri dan kanan',
      'Biru & putih; tiada bar alat utama'
    ],
    answer: 1,
    explanation: 'KDE (Kubuntu) secara lalai cenderung kepada warna biru dan kelabu, mempunyai satu bar alat di bahagian bawah skrin, serta satu menu utama.'
  },
  {
    id: 'p8',
    topic: 'desktop-env',
    type: 'mcq',
    slide: 'Slaid 8',
    question: 'Dalam GNOME (Ubuntu), menu navigasi utama secara lalainya dibahagikan kepada tiga submenu. Apakah tiga submenu tersebut?',
    options: [
      'Programs, Folders, Control Panel',
      'Applications, Places, System',
      'Files, Settings, Terminal',
      'Kmenu, Home, Preferences'
    ],
    answer: 1,
    explanation: 'GNOME (Ubuntu) membahagikan menunya kepada tiga submenu berasingan: Applications (aplikasi), Places (navigasi folder), dan System (tetapan sistem).'
  },
  {
    id: 'p9',
    topic: 'desktop-env',
    type: 'mcq',
    slide: 'Slaid 9',
    question: 'Berapakah bilangan pilihan utama (main options) dalam File Browser Preferences bagi KDE berbanding GNOME menurut nota?',
    options: [
      'KDE: 6 pilihan utama; GNOME: 5 pilihan utama',
      'KDE: 5 pilihan utama; GNOME: 6 pilihan utama',
      'KDE: 3 pilihan utama; GNOME: 4 pilihan utama',
      'Kedua-duanya mempunyai 5 pilihan utama'
    ],
    answer: 1,
    explanation: 'Menurut Slaid 9, KDE (Kubuntu) mempunyai lima (5) pilihan utama dengan banyak pilihan kecil dalam setiap submenu, manakala GNOME (Ubuntu) mempunyai enam (6) pilihan utama dan dianggap lebih ringkas oleh penyokongnya.'
  },
  {
    id: 'p10',
    topic: 'desktop-env',
    type: 'mcq',
    slide: 'Slaid 10',
    question: 'Bagaimanakah cara perubahan tetapan (Change mode) berkuat kuasa dalam KDE berbanding GNOME?',
    options: [
      'KDE berkuat kuasa serta-merta; GNOME perlu klik Apply atau Save',
      'KDE memerlukan pengguna klik Apply atau Save; GNOME biasanya berkuat kuasa serta-merta apabila pilihan baharu dipilih',
      'Kedua-duanya memerlukan komputer dimulakan semula (reboot)',
      'KDE hanya membenarkan perubahan melalui terminal CLI'
    ],
    answer: 1,
    explanation: 'Dalam KDE (Kubuntu), pengguna biasanya perlu mengklik Apply atau Save untuk mengekalkan perubahan (mirip Windows). Dalam GNOME (Ubuntu), perubahan lazimnya berkuat kuasa serta-merta.'
  },
  {
    id: 'p11',
    topic: 'desktop-env',
    type: 'fill',
    slide: 'Slaid 8',
    question: 'Dalam KDE (Kubuntu), semua atur cara boleh dicapai melalui satu menu utama yang dinamakan ________.',
    acceptableAnswers: ['kmenu', 'k-menu', 'k menu'],
    displayAnswer: 'kmenu',
    explanation: 'Slaid 8 menerangkan bahawa KDE menggunakan kmenu untuk mencapai semua program dan turut mempunyai butang navigasi pantas berbentuk folder.'
  },
  {
    id: 'p12',
    topic: 'desktop-env',
    type: 'tf',
    slide: 'Slaid 7–8',
    question: 'Susun atur lalai GNOME (Ubuntu) mempunyai dua toolbar (atas dan bawah) dan tidak boleh diubah langsung kepada format satu butang.',
    options: ['Benar', 'Salah'],
    answer: 1,
    explanation: 'Salah! Walaupun GNOME secara lalainya mempunyai dua toolbar dan tiga submenu (Applications, Places, System), Slaid 8 menyatakan anda masih boleh menukarnya kepada format satu butang (one-button format) jika mahu.'
  },

  // --- TOPIK 3: APLIKASI OPEN SOURCE ---
  {
    id: 'p13',
    topic: 'open-apps',
    type: 'mcq',
    slide: 'Slaid 12',
    question: 'Kategori aplikasi manakah yang merujuk kepada himpunan program untuk "knowledge workers" yang diedarkan bersama dengan antaramuka konsisten?',
    options: [
      'Entertainment application',
      'Office application',
      'Graphical Editor',
      'Web Application'
    ],
    answer: 1,
    explanation: 'Office application (contoh: OpenOffice.org) ialah koleksi program untuk pekerja berpengetahuan (knowledge workers) yang komponennya diedarkan bersama, mempunyai UI konsisten dan boleh berinteraksi antara satu sama lain.'
  },
  {
    id: 'p14',
    topic: 'open-apps',
    type: 'mcq',
    slide: 'Slaid 13',
    question: 'Manakah antara pasangan berikut merupakan contoh E-mail application dalam nota Bab 3?',
    options: [
      'GIMP dan Inkscape',
      'Thunderbird dan Spicebird',
      'Google Chrome dan Mozilla Firefox',
      'VariCAD dan VARKON'
    ],
    answer: 1,
    explanation: 'Slaid 13 menyenaraikan Thunderbird dan Spicebird sebagai contoh aplikasi e-mel (E-mail application).'
  },
  {
    id: 'p15',
    topic: 'open-apps',
    type: 'mcq',
    slide: 'Slaid 13',
    question: 'Semua perisian berikut merupakan contoh Graphical Editor dalam nota KECUALI:',
    options: ['GIMP', 'Inkscape', 'Digikam', 'Tecplot 7.0'],
    answer: 3,
    explanation: 'Contoh Graphical Editor pada Slaid 13 ialah GIMP, Inkscape, Digikam, K-3D, Jpatch, dan Bryce. Tecplot 7.0 disenaraikan di bawah Entertainment application pada Slaid 14.'
  },
  {
    id: 'p16',
    topic: 'open-apps',
    type: 'mcq',
    slide: 'Slaid 14',
    question: 'Dalam nota Slaid 14, apakah elemen utama dalam Entertainment application yang menggabungkan teks, audio, imej, video dan animasi secara interaktif?',
    options: ['Kernel', 'Multimedia', 'Inode', 'Viewport'],
    answer: 1,
    explanation: 'Multimedia memegang elemen utama dalam aplikasi hiburan (Entertainment application) yang merangkumi gabungan teks, audio, imej, video dan animasi untuk kesan khas, permainan, filem dan realiti maya.'
  },
  {
    id: 'p17',
    topic: 'open-apps',
    type: 'tf',
    slide: 'Slaid 13',
    question: 'E-mel hanya boleh ditukar melalui rangkaian Internet awam sahaja dan tidak boleh digunakan dalam rangkaian persendirian (private network).',
    options: ['Benar', 'Salah'],
    answer: 1,
    explanation: 'Salah! Slaid 13 menyatakan e-mel juga boleh ditukar dalam rangkaian selain Internet, sama ada rangkaian awam (public) mahupun persendirian (private).'
  },

  // --- TOPIK 4: FHS & DEVICE FILES (/dev) ---
  {
    id: 'p18',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 16',
    question: 'Apakah organisasi bukan berasaskan keuntungan yang menyelenggara File System Hierarchy Standard (FHS)?',
    options: [
      'Namesys Organization',
      'Linux Foundation (merangkumi HP, Red Hat, IBM dan Dell)',
      'Microsoft Open Source Group',
      'GNOME Free Software Committee'
    ],
    answer: 1,
    explanation: 'FHS diselenggara oleh Linux Foundation, sebuah organisasi bukan berasaskan keuntungan yang terdiri daripada vendor perisian dan perkakasan utama seperti HP, Red Hat, IBM dan Dell.'
  },
  {
    id: 'p19',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 16',
    question: 'Secara umumnya, FHS merupakan pemformalan dan sambungan daripada hierarki sistem fail tradisional yang mana?',
    options: [
      'Windows NTFS Hierarchy',
      'Berkeley Software Distribution (BSD) / Berkeley Unix',
      'MS-DOS FAT32 Structure',
      'macOS HFS+ Standard'
    ],
    answer: 1,
    explanation: 'Slaid 16 menyatakan FHS sebahagian besarnya adalah pemformalan dan lanjutan daripada hierarki sistem fail tradisional Berkeley Software Distribution (BSD), kadangkala dipanggil Berkeley Unix.'
  },
  {
    id: 'p20',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 17',
    question: 'Direktori manakah yang direka bentuk dalam FHS supaya BOLEH diletakkan pada partisi atau sistem fail yang berasingan daripada root ("/")?',
    options: [
      '/boot, /dev, dan /sbin',
      '/usr, /opt, dan /var',
      '/root, /etc, dan /bin',
      '/dev, /lib, dan /proc'
    ],
    answer: 1,
    explanation: 'Slaid 17 menjelaskan bahawa direktori /usr, /opt, dan /var direka bentuk sedemikian rupa supaya ia boleh ditempatkan pada partisi atau sistem fail yang lain.'
  },
  {
    id: 'p21',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 17–18',
    question: 'Menurut FHS, apakah empat fungsi utama yang WAJIB disokong oleh sistem fail root ("/") secara memadai?',
    options: [
      'Edit, compile, print, dan browse',
      'Boot, restore, recover, dan/atau repair sistem',
      'Format, compress, stream, dan encrypt',
      'Install GUI, play audio, email, dan chat'
    ],
    answer: 1,
    explanation: 'Sistem fail root ("/") mesti mencukupi untuk boot (termasuk mount sistem fail lain), restore (dari backup seperti floppy/tape), recover, dan/atau repair sistem yang rosak.'
  },
  {
    id: 'p22',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 20',
    question: 'Apakah fungsi fail khas /dev/random dalam sistem pengendalian berasaskan Unix/Linux?',
    options: [
      'Menyimpan fail sementara pengguna yang dipadam secara rawak',
      'Bertindak sebagai penjana nombor rawak (random/pseudorandom number generator) menggunakan hingar persekitaran daripada pemacu peranti',
      'Memilih direktori kerja secara rawak apabila terminal dibuka',
      'Mengagihkan ruang blok data secara rawak dalam Ext2'
    ],
    answer: 1,
    explanation: '/dev/random ialah fail khas yang berfungsi sebagai penjana nombor rawak atau pseudorawak dengan mengakses hingar persekitaran (environmental noise) yang dikumpul daripada pemacu peranti dan sumber lain.'
  },
  {
    id: 'p23',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 21',
    question: 'Dalam pengurusan fail peranti (/dev), apakah perbezaan antara nombor MAJOR dan nombor MINOR?',
    options: [
      'Major mengenal pasti pengguna; Minor mengenal pasti saiz fail',
      'Major mengenal pasti pemacu peranti (device driver); Minor mengenal pasti peranti tertentu yang dikawal oleh pemacu tersebut',
      'Major mengenal pasti partisi cakera; Minor mengenal pasti jenis sistem fail',
      'Major digunakan pada Linux; Minor hanya digunakan pada FreeBSD'
    ],
    answer: 1,
    explanation: 'Secara amnya, major number mengenal pasti device driver manakala minor number mengenal pasti peranti khusus (daripada banyak peranti) yang dikawal oleh pemacu tersebut.'
  },
  {
    id: 'p24',
    topic: 'fhs-dev',
    type: 'fill',
    slide: 'Slaid 21',
    question: 'Berdasarkan format sd<drive><partition>, fail peranti /dev/sdb6 merujuk kepada pemacu (drive) "b" dan partisi bernombor ________.',
    acceptableAnswers: ['6', 'enam', 'partition 6', 'partisi 6'],
    displayAnswer: '6',
    explanation: 'Dalam /dev/sdb6 (sd<drive><partition>), huruf "b" ialah pemacu (drive kedua) dan angka "6" ialah nombor partisi.'
  },
  {
    id: 'p25',
    topic: 'fhs-dev',
    type: 'mcq',
    slide: 'Slaid 22',
    question: 'Apakah DUA jenis piawai fail peranti (device files) dalam Linux berdasarkan cara perkakasan berinteraksi dan sistem pengendalian memproses I/O?',
    options: [
      'Static devices dan Dynamic devices',
      'Character devices dan Block devices',
      'Primary devices dan Secondary devices',
      'Input devices dan Network devices'
    ],
    answer: 1,
    explanation: 'Slaid 22 menyatakan terdapat dua jenis piawai fail peranti iaitu character devices dan block devices, dan sistem mengaksesnya menggunakan panggilan sistem piawai seperti fail biasa.'
  },

  // --- TOPIK 5: SISTEM FAIL LINUX ---
  {
    id: 'p26',
    topic: 'filesystems',
    type: 'mcq',
    slide: 'Slaid 25',
    question: 'Dalam sistem fail Ext2, saiz setiap fail dibundarkan ke atas kepada bilangan blok bulat (integral number of blocks). Secara purata, berapakah pembaziran ruang bagi setiap fail?',
    options: [
      'Tiada pembaziran langsung',
      'Separuh blok (half a block) bagi setiap fail',
      'Dua blok penuh bagi setiap fail',
      'Sepuluh peratus daripada saiz cakera'
    ],
    answer: 1,
    explanation: 'Slaid 25 menerangkan bahawa kerana saiz setiap fail dibundarkan ke bilangan bulat blok data dalam Ext2, secara purata anda membazirkan separuh blok (half a block) bagi setiap fail.'
  },
  {
    id: 'p27',
    topic: 'filesystems',
    type: 'mcq',
    slide: 'Slaid 26',
    question: 'Bagaimanakah Ext2 mentakrifkan topologi sistem fail untuk menerangkan setiap fail dalam sistem?',
    options: [
      'Menggunakan log bulat (circular log) dalam ReiserFS',
      'Menggunakan struktur data inode yang mempunyai nombor unik dan disimpan dalam inode tables',
      'Menggunakan jadual FAT di direktori /var',
      'Menggunakan fail khas /dev/random'
    ],
    answer: 1,
    explanation: 'Ext2 menerangkan setiap fail dengan satu struktur data inode yang mempunyai nombor unik tunggal, dan semua inode disimpan bersama dalam inode tables.'
  },
  {
    id: 'p28',
    topic: 'filesystems',
    type: 'mcq',
    slide: 'Slaid 27',
    question: 'Apakah kelebihan utama Ext3 berbanding Ext2?',
    options: [
      'Menghapuskan penggunaan inode sepenuhnya',
      'Meningkatkan kebolehpercayaan (reliability) dan menghapuskan keperluan menyemak sistem fail selepas penutupan tidak bersih (unclean shutdown)',
      'Menyokong kuota cakera yang lebih tinggi daripada ReiserFS sahaja',
      'Tidak menggunakan blok data langsung'
    ],
    answer: 1,
    explanation: 'Ext3 ialah Ext2 yang ditambah keupayaan journalling. Ia meningkatkan kebolehpercayaan dan menghapuskan keperluan semakan sistem fail selepas unclean shutdown, serta merupakan sistem fail lalai bagi Debian.'
  },
  {
    id: 'p29',
    topic: 'filesystems',
    type: 'mcq',
    slide: 'Slaid 28',
    question: 'Siapakah yang mengetuai pasukan di Namesys yang mereka bentuk ReiserFS, dan apakah satu kekurangannya pada Linux menurut nota?',
    options: [
      'Linus Torvalds; tidak menyokong direktori /usr',
      'Hans Reiser; disokong pada Linux tanpa sokongan kuota (without quota support)',
      'Richard Stallman; tidak menyokong journaling',
      'Ken Thompson; hanya berjalan pada Ubuntu'
    ],
    answer: 1,
    explanation: 'ReiserFS direka oleh pasukan di Namesys yang diketuai oleh Hans Reiser. Ia disokong pada Linux tanpa sokongan kuota (without quota support), dan menjadi lalai pada Elive, Xandros, Linspire, GoboLinux serta Yoper Linux.'
  },
  {
    id: 'p30',
    topic: 'filesystems',
    type: 'tf',
    slide: 'Slaid 28',
    question: 'Journaling bermaksud sistem fail yang menjejaki perubahan yang akan dibuat di dalam sebuah "journal" (lazimnya log bulat / circular log di kawasan khusus sistem fail).',
    options: ['Benar', 'Salah'],
    answer: 0,
    explanation: 'Benar! Itulah definisi tepat bagi journaling yang dinyatakan pada Slaid 28.'
  },

  // --- TOPIK 6: ARAHAN ASAS LINUX (CLI & NAUTILUS) ---
  {
    id: 'p31',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 31',
    question: 'Apakah fungsi arahan `cd -` dan `cd ..` dalam Linux?',
    options: [
      '`cd -` ke direktori home; `cd ..` ke direktori root',
      '`cd -` ialah undo (kembali ke direktori sebelumnya); `cd ..` keluar satu langkah ke direktori induk',
      '`cd -` memadam direktori; `cd ..` mencipta direktori baharu',
      '`cd -` memaparkan fail tersembunyi; `cd ..` menyalin fail'
    ],
    answer: 1,
    explanation: 'Menurut Slaid 31: `cd -` berfungsi sebagai undo (balik ke direktori sebelumnya), `cd ~` ke direktori home pengguna, dan `cd ..` keluar dari direktori satu langkah.'
  },
  {
    id: 'p32',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 33',
    question: 'Arahan manakah yang digunakan untuk menyenaraikan semua fail TERMASUK fail tersembunyi (hidden files)?',
    options: ['ls -l', 'ls -a', 'ls /home/user', 'pwd -a'],
    answer: 1,
    explanation: '`ls -a` memaparkan senarai fail termasuk fail tersembunyi (hidden files), manakala `ls -l` memaparkan perincian (detail).'
  },
  {
    id: 'p33',
    topic: 'cli-commands',
    type: 'fill',
    slide: 'Slaid 34',
    question: 'Apakah maksud penuh singkatan bagi arahan `pwd`?',
    acceptableAnswers: ['print working directory'],
    displayAnswer: 'print working directory',
    explanation: '`pwd` bermaksud "print working directory", yang memberitahu pengguna lokasi direktori semasa mereka.'
  },
  {
    id: 'p34',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 35',
    question: 'Apakah tiga nilai cap masa (date/time values) yang dikaitkan dengan setiap fail pada sistem fail Ext2?',
    options: [
      'rtime, wtime, xtime',
      'atime (last access), mtime (last modification), ctime (last change to inode)',
      'btime, dtime, ftime',
      'stime, ltime, utime'
    ],
    answer: 1,
    explanation: 'Slaid 35 menyenaraikan 3 nilai masa pada Ext2: `atime` (masa capaian terakhir), `mtime` (masa pengubahsuaian terakhir), dan `ctime` (masa perubahan terakhir pada inode fail).'
  },
  {
    id: 'p35',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 35',
    question: 'Apakah yang berlaku apabila anda menjalankan arahan `touch nota.txt` sekiranya fail `nota.txt` BELUM wujud?',
    options: [
      'Ralat akan dipaparkan dan tiada fail dicipta',
      'Satu fail kosong bernama nota.txt akan dicipta',
      'Ia akan membuka editor teks bergrafik gedit',
      'Ia akan memadam direktori semasa'
    ],
    answer: 1,
    explanation: 'Arahan `touch` mengubah cap tarikh/masa fail kepada masa semasa, dan mencipta fail kosong sekiranya fail tersebut belum wujud.'
  },
  {
    id: 'p36',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 37',
    question: 'Apakah perbezaan antara `cat abc.txt > cba.txt` dengan `cat abc.txt >> cba.txt`?',
    options: [
      'Tiada perbezaan, kedua-duanya memaparkan fail secara terbalik',
      '`>` menulis ganti (overwrite) isi cba.txt, manakala `>>` menambah (append) isi abc.txt di hujung cba.txt',
      '`>` menyalin direktori, manakala `>>` memadam fail',
      '`>` hanya untuk fail teks, manakala `>>` untuk fail binari'
    ],
    answer: 1,
    explanation: 'Pengendali ubah hala `>` akan mencipta atau menulis ganti (overwrite) fail sasaran, manakala `>>` akan menyambung/menambah (append) kandungan baharu di bahagian akhir fail sasaran.'
  },
  {
    id: 'p37',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 38',
    question: 'Secara lalai (tanpa pilihan angka), berapakah bilangan baris pertama yang dipaparkan oleh arahan `head`?',
    options: ['4 baris', '5 baris', '10 baris', '20 baris'],
    answer: 2,
    explanation: 'Slaid 38 menyatakan arahan `head` mencetak bahagian pertama fail sebanyak 10 baris secara lalai (contoh lain: `head -5 <filename>` mencetak 5 baris pertama).'
  },
  {
    id: 'p38',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 40',
    question: 'Mengapakah disarankan menggunakan pilihan `-i` pada arahan `cp -i dns3b rekod_polis`?',
    options: [
      'Untuk menyalin fail secara tersembunyi (invisible)',
      'Kerana tiada arahan undo dalam Linux CLI; `-i` (interactive) akan meminta pengesahan sebelum menulis ganti fail penting',
      'Untuk menukar nombor inode fail secara automatik',
      'Untuk menyalin direktori berserta kandungannya'
    ],
    answer: 1,
    explanation: 'Tiada arahan undo dalam Linux CLI. Pilihan `-i` (interactive) pada `cp` dan `mv` akan memaparkan gesaan pengesahan sebelum fail sedia ada ditulis ganti.'
  },
  {
    id: 'p39',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 41',
    question: 'Apakah kesan arahan `mv file1 dir1/file2`?',
    options: [
      'Menyalin file1 ke dir1 dan mengekalkan fail asal',
      'Memindahkan file1 ke dalam dir1 sambil menamakannya semula sebagai file2',
      'Memadam file1 dan mencipta direktori dir1/file2',
      'Menggabungkan isi file1 ke dalam file2 tanpa memindahkannya'
    ],
    answer: 1,
    explanation: 'Slaid 41 menerangkan bahawa `mv file1 dir1/file2` menamakan semula fail kepada `file2` dan memindahkannya ke dalam direktori `dir1`.'
  },
  {
    id: 'p40',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 42',
    question: 'Apakah fungsi pilihan `-p` dan `-m 755` dalam arahan `mkdir`?',
    options: [
      '`-p` memadam folder induk; `-m 755` menamakan semula folder',
      '`-p` mencipta direktori induk bersama subdirektori (`[parent]/[sub]`); `-m 755` menetapkan mod kebenaran (permission) direktori',
      '`-p` memaparkan laluan direktori; `-m 755` menyalin 755 fail',
      '`-p` menukar pemilik folder; `-m 755` memampatkan folder'
    ],
    answer: 1,
    explanation: 'Menurut Slaid 42: `mkdir -p [parent]/[sub]` mencipta struktur direktori induk dan subdirektori sekaligus, manakala `mkdir -m 755 <mydirectory>` menetapkan kebenaran (mode) 755.'
  },
  {
    id: 'p41',
    topic: 'cli-commands',
    type: 'mcq',
    slide: 'Slaid 45',
    question: 'Arahan manakah yang TIDAK boleh digunakan untuk memadam direktori yang masih mempunyai fail di dalamnya?',
    options: [
      'rm -r <folder>',
      'rm -rf <foldername>',
      'rmdir <folder>',
      'Semua arahan di atas boleh memadam folder berisi'
    ],
    answer: 2,
    explanation: 'Slaid 45 membezakan dengan jelas: `rmdir <folder>` hanya untuk folder kosong (empty folder), manakala `rm -r` dan `rm -rf` digunakan untuk folder yang mempunyai kandungan.'
  },
  {
    id: 'p42',
    topic: 'cli-commands',
    type: 'tf',
    slide: 'Slaid 43',
    question: 'Dalam Nautilus (GUI), apabila anda memilih File -> Create Folder, satu folder bernama "untitled" akan ditambah dengan namanya sedia dipilih supaya anda boleh terus menaip nama baharu dan menekan Return.',
    options: ['Benar', 'Salah'],
    answer: 0,
    explanation: 'Benar! Slaid 43 menyenaraikan langkah tepat mencipta folder dalam Nautilus: pilih folder sasaran -> File->Create Folder (atau klik kanan -> Create Folder) -> folder untitled ditambah -> taip nama dan tekan Return.'
  }
];

/* --------------------------------------------------------------------------
   2. SOALAN SITUASI & KAJIAN KES (12 Senario KBAT / Aplikasi CLO 2 & CLO 3)
   -------------------------------------------------------------------------- */
const SITUATIONAL_CASES = [
  {
    id: 's1',
    topic: 'desktop-env',
    difficulty: 'Sederhana',
    clo: 'CLO 3',
    slide: 'Slaid 7–10',
    title: 'Migrasi Pekerja Pejabat dari Windows ke Linux',
    scenario: 'Sebuah firma guaman ingin beralih daripada sistem operasi Windows kepada Linux. Pekerja mereka sudah biasa dengan satu bar alat (toolbar) di bahagian bawah skrin, satu menu utama, serta sistem tetapan yang meminta mereka menekan butang "Apply" atau "Save" sebelum perubahan berkuat kuasa agar tidak tersilap ubah tetapan secara tidak sengaja.',
    question: 'Persekitaran desktop (Desktop Environment) manakah yang paling sesuai dicadangkan kepada firma tersebut?',
    options: [
      'GNOME (Ubuntu) kerana mempunyai dua bar alat dan perubahan terus berkuat kuasa serta-merta',
      'KDE (Kubuntu) kerana mempunyai satu bar alat di bawah, satu menu utama (kmenu), dan memerlukan klik Apply/Save seperti Windows',
      'Tiling Window Manager kerana tetingkap tidak bertindih langsung',
      'CLI tulen tanpa X Windows supaya pekerja dapat menghafal arahan'
    ],
    answer: 1,
    explanation: 'KDE (Kubuntu) terkenal dengan reputasi "more Windows-like": mempunyai satu toolbar di bawah, satu main menu (kmenu), tema lalai biru/kelabu, serta memerlukan pengguna klik Apply atau Save untuk mengekalkan perubahan.'
  },
  {
    id: 's2',
    topic: 'gui-xwin',
    difficulty: 'KBAT',
    clo: 'CLO 3',
    slide: 'Slaid 4',
    title: 'Menjalankan Aplikasi Grafik Pelayan dari Komputer Jarak Jauh',
    scenario: 'Amir ialah seorang pentadbir rangkaian. Beliau mempunyai sebuah pelayan UNIX di bilik pelayan yang menjalankan perisian pemantauan grafik, tetapi beliau mahu atur cara tersebut dijalankan di pelayan sambil memaparkan tetingkap grafiknya pada skrin komputer ribanya melalui rangkaian tempatan.',
    question: 'Teknologi asas manakah dalam nota Bab 3 yang membolehkan konsep pelaksanaan pada satu komputer dan paparan pada komputer lain ini berlaku?',
    options: [
      'Inode tables dalam sistem fail Ext2',
      'X Windows, kerana ia berasaskan protokol rangkaian yang berfungsi secara konsep seperti versi grafik Telnet',
      'Nautilus File Manager',
      'Fail peranti /dev/random'
    ],
    answer: 1,
    explanation: 'Slaid 4 menjelaskan bahawa X Windows berasaskan protokol rangkaian (network protocol) yang membolehkan atur cara berjalan pada satu komputer tetapi dipaparkan pada komputer lain — secara konsepnya versi grafik bagi Telnet.'
  },
  {
    id: 's3',
    topic: 'gui-xwin',
    difficulty: 'Sederhana',
    clo: 'CLO 3',
    slide: 'Slaid 5',
    title: 'Pengaturcara Memerlukan 4 Panel Serentak Tanpa Bertindih',
    scenario: 'Hafiz sedang membangunkan sistem pelayan dan perlu melihat tetingkap kod, pelayar web, terminal log, dan nota dokumentasi secara serentak pada satu skrin tanpa perlu mengalihkan tetingkap yang bertindih-tindih.',
    question: 'Jenis X Windows Window Manager manakah yang paling menepati gaya kerja Hafiz?',
    options: [
      'Stacking window manager',
      'Tiling window manager',
      'Compositing window manager',
      'Virtual window manager'
    ],
    answer: 1,
    explanation: 'Tiling window manager menyusun skrin kepada bingkai-bingkai yang saling tidak bertindih (mutually non-overlapping frames), menjadikannya ideal untuk memantau berbilang tetingkap serentak (seperti contoh ArchLinux AwesomeWM pada Slaid 5).'
  },
  {
    id: 's4',
    topic: 'gui-xwin',
    difficulty: 'KBAT',
    clo: 'CLO 3',
    slide: 'Slaid 3',
    title: 'Ralat Konfigurasi Sistem yang Sukar Dikesan pada GUI',
    scenario: 'Farah menggunakan alat tetapan GUI pada pelayan Linux untuk mengubah konfigurasi sistem. Tiba-tiba perkhidmatan rangkaian gagal berfungsi, namun Farah tidak dapat melihat proses terperinci yang telah dijalankan dan tidak dapat menyemak semula kesilapan langkah sebelumnya.',
    question: 'Berdasarkan Slaid 3, apakah DUA kelemahan GUI yang sedang dialami oleh Farah?',
    options: [
      'GUI menyukarkan navigasi dan memerlukan hafalan kod CLI',
      'GUI menyembunyikan proses command line (sukar troubleshoot) dan tidak boleh kembali menyemak input baris arahan sebelumnya apabila berlaku kesilapan',
      'GUI tidak menyokong perisian OpenOffice dan GIMP',
      'GUI membazirkan separuh blok data bagi setiap fail'
    ],
    answer: 1,
    explanation: 'Slaid 3 menggariskan kelemahan GUI: (1) Abstraction kehilangan kuasa flag spesifik, (2) menyembunyikan proses CLI sehingga sukar troubleshoot, dan (3) jika tersilap ("mess something up"), tidak boleh merujuk semula baris arahan terdahulu.'
  },
  {
    id: 's5',
    topic: 'open-apps',
    difficulty: 'Asas',
    clo: 'CLO 3',
    slide: 'Slaid 12–13',
    title: 'Pakej Perisian Sumber Terbuka untuk Agensi Kreatif Baharu',
    scenario: 'Sebuah syarikat pemula reka bentuk grafik ingin menjimatkan kos lesen perisian dengan menggunakan sistem operasi Linux. Staf mereka memerlukan: (i) perisian suntingan gambar & ilustrasi vektor, (ii) klien e-mel desktop, dan (iii) suit pejabat untuk menyediakan kertas kerja.',
    question: 'Gabungan perisian sumber terbuka manakah yang TEPAT berdasarkan nota Slaid 12–13?',
    options: [
      'GIMP/Inkscape (Grafik), Thunderbird (E-mel), dan OpenOffice.org (Pejabat)',
      'Tecplot 7.0 (Grafik), Google Chrome (E-mel), dan VariCAD (Pejabat)',
      'Spicebird (Grafik), Digikam (E-mel), dan Mozilla Firefox (Pejabat)',
      'Nautilus (Grafik), K-3D (E-mel), dan Jpatch (Pejabat)'
    ],
    answer: 0,
    explanation: 'Berdasarkan Slaid 12–13: OpenOffice.org ialah Office application, Thunderbird/Spicebird ialah E-mail application, manakala GIMP, Inkscape, Digikam, K-3D, Jpatch dan Bryce ialah Graphical Editor.'
  },
  {
    id: 's6',
    topic: 'fhs-dev',
    difficulty: 'KBAT',
    clo: 'CLO 2',
    slide: 'Slaid 17–18',
    title: 'Pelayan Gagal Boot Selepas Partisi Data Rosak',
    scenario: 'Seorang juruteknik baru mencadangkan pemisahan partisi pelayan Linux. Beliau bercadang meletakkan utiliti pemulihan sistem (recovery/repair utilities) dan utiliti restore backup di dalam partisi berasingan `/var` supaya partisi root `/` menjadi sekecil mungkin.',
    question: 'Mengapakah cadangan juruteknik tersebut MELANGGAR piawaian FHS?',
    options: [
      'Kerana `/var` tidak boleh diasingkan ke partisi lain sama sekali',
      'Kerana FHS mewajibkan sistem fail root `/` memiliki semua utiliti penting untuk boot, restore daripada backup, recover dan repair sistem walaupun partisi lain belum di-mount atau rosak',
      'Kerana `/var` hanya menyimpan fail peranti `/dev`',
      'Kerana FHS tidak membenarkan lebih daripada satu partisi dalam Linux'
    ],
    answer: 1,
    explanation: 'Slaid 17–18 menegaskan bahawa walaupun `/usr`, `/opt`, dan `/var` direka agar boleh berada di partisi lain, sistem fail root `/` MESTI mengandungi utiliti mencukupi untuk boot, mount sistem fail lain, diagnose/reconstruct sistem rosak (recover/repair), serta restore dari backup.'
  },
  {
    id: 's7',
    topic: 'fhs-dev',
    difficulty: 'Sederhana',
    clo: 'CLO 2',
    slide: 'Slaid 20–21',
    title: 'Mendiagnosis Storan Tambahan dan Penjanaan Kunci Keselamatan',
    scenario: 'Dalam sebuah makmal Linux, anda mendapati satu peranti storan baharu dikesan pada laluan `/dev/sdb6`, manakala satu skrip keselamatan pula membaca bait rawak daripada `/dev/random` untuk menjana kunci penyulitan.',
    question: 'Pernyataan manakah yang PALING TEPAT menerangkan kedua-dua fail peranti tersebut?',
    options: [
      '`/dev/sdb6` ialah partisi ke-6 pada pemacu `b`; `/dev/random` menjana nombor rawak daripada hingar persekitaran pemacu peranti',
      '`/dev/sdb6` ialah pemacu ke-6 pada partisi `b`; `/dev/random` ialah fail log ralat sistem',
      '`/dev/sdb6` ialah character device untuk papan kekunci; `/dev/random` ialah block device untuk cakera keras',
      '`/dev/sdb6` diuruskan oleh GNOME sahaja; `/dev/random` hanya wujud dalam FreeBSD'
    ],
    answer: 0,
    explanation: 'Format `sd<drive><partition>` bermaksud `/dev/sdb6` ialah drive `b`, partition `6`. Sementara `/dev/random` ialah fail khas penjana nombor rawak/pseudorawak yang mengakses environmental noise dari device drivers.'
  },
  {
    id: 's8',
    topic: 'filesystems',
    difficulty: 'KBAT',
    clo: 'CLO 2',
    slide: 'Slaid 25–28',
    title: 'Memilih Sistem Fail untuk Pelayan Debian di Kawasan Kerap Putus Elektrik',
    scenario: 'Sebuah makmal komputer menjalankan pelayan Debian di bangunan yang sering mengalami gangguan bekalan elektrik (unclean shutdown). Selain itu, pentadbir sistem juga mahu mengaktifkan sokongan kuota cakera (disk quota) kepada pelajar.',
    question: 'Antara Ext2, Ext3, dan ReiserFS, sistem fail manakah yang PALING SESUAI dipilih dan mengapa?',
    options: [
      'Ext2, kerana ia tidak memerlukan journaling dan tidak membazirkan ruang blok',
      'Ext3, kerana ia merupakan sistem fail lalai Debian yang menyokong journaling (elak semakan fail selepas unclean shutdown) dan tidak mempunyai isu ketiadaan sokongan kuota seperti ReiserFS',
      'ReiserFS, kerana ia dibangunkan khusus tanpa log bulat dan menyokong penuh kuota dalam nota',
      'Ext2, kerana ia satu-satunya sistem fail yang menggunakan inode tables'
    ],
    answer: 1,
    explanation: 'Ext3 ialah sistem fail lalai bagi Debian yang menambah journaling pada Ext2 untuk meningkatkan kebolehpercayaan serta mengelak semakan sistem fail selepas unclean shutdown. ReiserFS pula dinyatakan pada Slaid 28 sebagai disokong pada Linux "without quota support".'
  },
  {
    id: 's9',
    topic: 'cli-commands',
    difficulty: 'Sederhana',
    clo: 'CLO 2',
    slide: 'Slaid 37–38',
    title: 'Menggabungkan Laporan Log Tanpa Menghapuskan Rekod Lama',
    scenario: 'Ali mempunyai dua fail teks: `log_hari_ini.txt` dan `arkib_log.txt`. Beliau mahu menambah (append) kandungan `log_hari_ini.txt` ke bahagian bawah `arkib_log.txt` tanpa memadam rekod lama di dalam `arkib_log.txt`, kemudian menyemak 4 baris terakhir sahaja bagi memastikan data berjaya ditambah.',
    question: 'Turutan arahan manakah yang betul untuk menyelesaikan tugasan Ali?',
    options: [
      '`cat log_hari_ini.txt > arkib_log.txt` diikuti `head -4 arkib_log.txt`',
      '`cat log_hari_ini.txt >> arkib_log.txt` diikuti `tail -4 arkib_log.txt`',
      '`cp log_hari_ini.txt arkib_log.txt` diikuti `less -4 arkib_log.txt`',
      '`mv log_hari_ini.txt arkib_log.txt` diikuti `tail +4 arkib_log.txt`'
    ],
    answer: 1,
    explanation: 'Pengendali `>>` menambah (append) kandungan tanpa menulis ganti fail sedia ada (berbeza dengan `>` yang menulis ganti). `tail -4 arkib_log.txt` pula memaparkan 4 baris terakhir dari hujung fail.'
  },
  {
    id: 's10',
    topic: 'cli-commands',
    difficulty: 'Sederhana',
    clo: 'CLO 2',
    slide: 'Slaid 40',
    title: 'Menyalin Fail Kritikal Tanpa Risiko Terpadam Secara Tidak Sengaja',
    scenario: 'Pegawai IT perlu menyalin fail `dns3b` ke fail sasaran bernama `rekod_polis`. Namun beliau tidak pasti sama ada `rekod_polis` sudah wujud dan mengandungi data penting yang tidak boleh hilang.',
    question: 'Apakah arahan paling selamat yang perlu dijalankan oleh pegawai IT tersebut?',
    options: [
      '`cp dns3b rekod_polis`',
      '`cp -i dns3b rekod_polis`',
      '`rm rekod_polis` kemudian `cp dns3b rekod_polis`',
      '`mv dns3b rekod_polis`'
    ],
    answer: 1,
    explanation: 'Oleh sebab Linux CLI tidak mempunyai arahan undo, menggunakan pilihan `-i` (interactive) dalam `cp -i dns3b rekod_polis` akan memberi amaran dan meminta pengesahan sebelum menulis ganti fail sedia ada.'
  },
  {
    id: 's11',
    topic: 'cli-commands',
    difficulty: 'KBAT',
    clo: 'CLO 2',
    slide: 'Slaid 45',
    title: 'Gagal Memadam Folder Projek Lama Menggunakan `rmdir`',
    scenario: 'Siti cuba memadam folder `projek_lama` menggunakan arahan `rmdir projek_lama`, tetapi terminal memaparkan ralat bahawa direktori tersebut tidak kosong kerana masih terdapat beberapa fail di dalamnya.',
    question: 'Apakah sebab ralat berlaku dan arahan manakah yang perlu digunakan oleh Siti?',
    options: [
      '`rmdir` hanya untuk fail teks; Siti perlu guna `rm *.txt`',
      '`rmdir` hanya memadam folder kosong; Siti perlu gunakan `rm -r projek_lama` (atau `rm -rf projek_lama`) untuk memadam folder yang mempunyai kandungan',
      '`rmdir` hanya berfungsi dalam Nautilus; Siti perlu tukar ke KDE',
      'Siti perlu jalankan `touch projek_lama` terlebih dahulu sebelum `rmdir`'
    ],
    answer: 1,
    explanation: 'Slaid 45 menyatakan `rmdir <folder>` khusus untuk folder kosong (empty folder). Untuk folder yang mempunyai kandungan, gunakan `rm -r <folder>` atau `rm -rf <foldername>`.'
  },
  {
    id: 's12',
    topic: 'cli-commands',
    difficulty: 'Sederhana',
    clo: 'CLO 2',
    slide: 'Slaid 35',
    title: 'Mengaudit Aktiviti Capaian dan Pengubahsuaian Fail pada Ext2',
    scenario: 'Seorang penyiasat forensik digital sedang memeriksa fail pada sistem fail Ext2 untuk mengetahui tiga perkara: bilakah kali terakhir fail itu dibuka/dibaca, bilakah isi kandungannya kali terakhir diubah, dan bilakah maklumat inodenya kali terakhir berubah.',
    question: 'Apakah urutan tepat bagi tiga cap masa (timestamp) yang perlu dirujuk oleh penyiasat tersebut?',
    options: [
      'mtime, ctime, atime',
      'atime, mtime, ctime',
      'ctime, atime, mtime',
      'itime, ftime, dtime'
    ],
    answer: 1,
    explanation: 'Pada sistem fail Ext2 (Slaid 35): `atime` = masa capaian terakhir (last access), `mtime` = masa pengubahsuaian isi fail terakhir (last modification), dan `ctime` = masa perubahan terakhir pada inode fail.'
  }
];

/* --------------------------------------------------------------------------
   3. MAKMAL SITUASI TERMINAL CLI (12 Misi Amali Interaktif — CLO 2)
   -------------------------------------------------------------------------- */
const TERMINAL_CHALLENGES = [
  {
    id: 't1',
    title: 'Semak Lokasi Direktori Semasa',
    slide: 'Slaid 34',
    cwd: '/home/student/FP501/lab3',
    prompt: 'student@ubuntu:~/FP501/lab3$',
    scenario: 'Anda baru sahaja berpindah antara beberapa folder di dalam pelayan dan terlupa di mana lokasi direktori kerja semasa anda. Jalankan arahan untuk mencetak laluan penuh direktori semasa.',
    contextFiles: 'Lokasi tersembunyi di dalam sistem fail pelayan',
    validators: [/^pwd$/],
    sampleAnswer: 'pwd',
    hint: 'Singkatan bagi "print working directory" (3 huruf kecil).',
    simOutput: '/home/student/FP501/lab3',
    explanation: 'Arahan `pwd` (Print Working Directory) memaparkan laluan penuh direktori kerja semasa anda.'
  },
  {
    id: 't2',
    title: 'Papar Semua Fail Termasuk Fail Tersembunyi',
    slide: 'Slaid 33',
    cwd: '/home/student',
    prompt: 'student@ubuntu:~$',
    scenario: 'Pensyarah memberitahu terdapat fail konfigurasi tersembunyi (bermula dengan titik seperti `.bashrc`) di dalam direktori semasa anda. Jalankan arahan untuk menyenaraikan semua fail termasuk fail tersembunyi.',
    contextFiles: 'nota.txt  FP501/  .bashrc  .profile',
    validators: [/^ls\s+-a$/, /^ls\s+-(la|al)$/, /^ls\s+-a\s+-l$/, /^ls\s+-l\s+-a$/],
    sampleAnswer: 'ls -a',
    hint: 'Gunakan arahan `ls` bersama pilihan `-a` (all / include hidden file).',
    simOutput: '.  ..  .bashrc  .profile  FP501  nota.txt',
    explanation: '`ls -a` memaparkan semua fail termasuk fail tersembunyi (hidden files). Anda juga boleh menggabungkannya dengan `-l` (`ls -la`) untuk perincian penuh.'
  },
  {
    id: 't3',
    title: 'Kembali ke Direktori Sebelumnya (Undo)',
    slide: 'Slaid 31',
    cwd: '/var/log',
    prompt: 'student@ubuntu:/var/log$',
    scenario: 'Anda baru berpindah dari `/home/student/Document` ke `/var/log`. Anda ingin kembali semula ke direktori sebelumnya dengan pantas menggunakan pilihan "undo" pada arahan `cd`.',
    contextFiles: 'Direktori terdahulu: /home/student/Document',
    validators: [/^cd\s+-$/],
    sampleAnswer: 'cd -',
    hint: 'Gunakan arahan `cd` diikuti tanda sengkang (dash).',
    simOutput: '/home/student/Document',
    explanation: 'Menurut Slaid 31, `cd -` bertindak sebagai undo untuk kembali ke direktori kerja sebelumnya.'
  },
  {
    id: 't4',
    title: 'Cipta Fail Kosong Baharu',
    slide: 'Slaid 35',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Anda diminta mencipta satu fail kosong bernama `laporan.txt` dalam direktori semasa tanpa membuka editor teks.',
    contextFiles: 'Isi semasa: dns3b  rekod_polis',
    validators: [/^touch\s+laporan\.txt$/],
    sampleAnswer: 'touch laporan.txt',
    hint: 'Gunakan arahan yang mencipta fail kosong dan mengemas kini cap masa fail.',
    simOutput: '[Fail kosong "laporan.txt" berjaya dicipta dengan cap masa semasa]',
    explanation: '`touch laporan.txt` mencipta fail kosong baharu jika ia belum wujud, atau mengemas kini cap masanya jika sudah wujud.'
  },
  {
    id: 't5',
    title: 'Tambah (Append) Kandungan Fail ke Fail Lain',
    slide: 'Slaid 37',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Anda perlu menambahkan isi fail `abc.txt` ke bahagian hujung fail `cba.txt` TANPA menulis ganti (overwrite) kandungan lama dalam `cba.txt`.',
    contextFiles: 'abc.txt (12 baris)   cba.txt (25 baris)',
    validators: [/^cat\s+abc\.txt\s*>>\s*cba\.txt$/],
    sampleAnswer: 'cat abc.txt >> cba.txt',
    hint: 'Gunakan `cat` bersama pengendali `>>` (dua tanda lebih besar).',
    simOutput: '[Kandungan abc.txt berjaya ditambah ke hujung cba.txt tanpa menghapuskan data lama]',
    explanation: '`cat abc.txt >> cba.txt` menyambung (append) isi `abc.txt` ke dalam `cba.txt`.'
  },
  {
    id: 't6',
    title: 'Papar 5 Baris Pertama Fail',
    slide: 'Slaid 38',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Fail `senarai.txt` mempunyai ratusan baris. Anda hanya mahu melihat 5 baris pertama sahaja di terminal.',
    contextFiles: 'senarai.txt (320 baris)',
    validators: [/^head\s+-5\s+senarai\.txt$/, /^head\s+-n\s*5\s+senarai\.txt$/],
    sampleAnswer: 'head -5 senarai.txt',
    hint: 'Gunakan `head` dengan pilihan `-5` diikuti nama fail.',
    simOutput: '1: Sistem Operasi Sumber Terbuka\n2: Bab 3 - Linux Filesystem Management\n3: Ext2, Ext3, ReiserFS\n4: FHS - Linux Foundation\n5: X Windows & Desktop Environment',
    explanation: '`head -5 senarai.txt` mencetak 5 baris pertama daripada fail (secara lalai `head` mencetak 10 baris).'
  },
  {
    id: 't7',
    title: 'Papar 4 Baris Terakhir Fail Log',
    slide: 'Slaid 38',
    cwd: '/var/log',
    prompt: 'student@ubuntu:/var/log$',
    scenario: 'Untuk menyemak ralat paling terkini, paparkan 4 baris terakhir bagi fail `sistem.log`.',
    contextFiles: 'sistem.log (1,240 baris)',
    validators: [/^tail\s+-4\s+sistem\.log$/, /^tail\s+-n\s*4\s+sistem\.log$/],
    sampleAnswer: 'tail -4 sistem.log',
    hint: 'Gunakan `tail` dengan pilihan `-4` diikuti nama fail.',
    simOutput: '[14:55:01] Mounted /dev/sdb6 successfully\n[14:56:12] Ext3 journal clean\n[14:58:40] User student logged in\n[15:00:02] Backup check completed',
    explanation: '`tail -4 sistem.log` memaparkan 4 baris terakhir dari hujung fail.'
  },
  {
    id: 't8',
    title: 'Salin Fail Secara Selamat (Interactive)',
    slide: 'Slaid 40',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Salin fail `dns3b` ke fail `rekod_polis`, tetapi pastikan terminal meminta pengesahan (interactive) terlebih dahulu sekiranya `rekod_polis` sudah wujud.',
    contextFiles: 'dns3b   rekod_polis',
    validators: [/^cp\s+-i\s+dns3b\s+rekod_polis$/],
    sampleAnswer: 'cp -i dns3b rekod_polis',
    hint: 'Gunakan arahan `cp` dengan pilihan `-i` sebelum fail sumber dan sasaran.',
    simOutput: "cp: overwrite 'rekod_polis'? y\n[Fail dns3b berjaya disalin ke rekod_polis dengan pengesahan]",
    explanation: 'Pilihan `-i` (interactive) melindungi fail penting daripada ditulis ganti secara tidak sengaja.'
  },
  {
    id: 't9',
    title: 'Salin Berbilang Fail ke Satu Direktori',
    slide: 'Slaid 40',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Salin tiga fail iaitu `file1`, `file2`, dan `file3` ke dalam direktori `dir1` menggunakan SATU baris arahan sahaja.',
    contextFiles: 'file1  file2  file3  dir1/',
    validators: [/^cp\s+file1\s+file2\s+file3\s+dir1\/?$/],
    sampleAnswer: 'cp file1 file2 file3 dir1',
    hint: 'Senaraikan semua fail sumber diikuti nama direktori sasaran di hujung: `cp <f1> <f2> <f3> <dir>`.',
    simOutput: '[file1, file2, dan file3 berjaya disalin ke dalam dir1/]',
    explanation: 'Slaid 40 menunjukkan anda boleh menyalin beberapa fail serentak ke dalam satu direktori dengan meletakkan nama direktori pada hujung arahan.'
  },
  {
    id: 't10',
    title: 'Pindah dan Namakan Semula Fail Serentak',
    slide: 'Slaid 41',
    cwd: '/home/student/FP501',
    prompt: 'student@ubuntu:~/FP501$',
    scenario: 'Pindahkan fail `file1` ke dalam direktori `dir1` dan pada masa yang sama namakannya semula menjadi `file2`.',
    contextFiles: 'file1   dir1/',
    validators: [/^mv\s+file1\s+dir1\/file2$/, /^mv\s+-i\s+file1\s+dir1\/file2$/],
    sampleAnswer: 'mv file1 dir1/file2',
    hint: 'Gunakan `mv` diikuti fail asal dan laluan destinasi berserta nama baharu (`dir1/file2`).',
    simOutput: '[file1 berjaya dipindahkan ke dir1/ sebagai file2]',
    explanation: '`mv file1 dir1/file2` memindahkan dan menamakan semula fail dalam satu langkah.'
  },
  {
    id: 't11',
    title: 'Cipta Direktori Induk & Subdirektori dengan Kebenaran',
    slide: 'Slaid 42',
    cwd: '/home/student',
    prompt: 'student@ubuntu:~$',
    scenario: 'Cipta direktori induk `projek` bersama subdirektori `bab3` di dalamnya dalam satu arahan (walaupun folder `projek` belum wujud lagi).',
    contextFiles: 'Folder "projek" belum wujud lagi',
    validators: [/^mkdir\s+-p\s+projek\/bab3\/?$/],
    sampleAnswer: 'mkdir -p projek/bab3',
    hint: 'Gunakan arahan `mkdir` dengan pilihan `-p` diikuti `[parent]/[sub]`.',
    simOutput: '[Direktori projek/ dan subdirektori projek/bab3/ berjaya dicipta]',
    explanation: 'Slaid 42 menyatakan `mkdir -p [parent]/[sub]` mencipta direktori induk dan subdirektori secara serentak.'
  },
  {
    id: 't12',
    title: 'Padam Semua Fail .txt dan Folder Berisi',
    slide: 'Slaid 45',
    cwd: '/home/student/tmp',
    prompt: 'student@ubuntu:~/tmp$',
    scenario: 'Direktori `backup_lama` masih mempunyai fail di dalamnya dan anda mahu memadam folder tersebut berserta semua kandungannya secara rekursif (tanpa ralat folder tidak kosong).',
    contextFiles: 'backup_lama/ (mengandungi 6 fail)',
    validators: [/^rm\s+-r\s+backup_lama\/?$/, /^rm\s+-rf\s+backup_lama\/?$/, /^rm\s+-fr\s+backup_lama\/?$/],
    sampleAnswer: 'rm -r backup_lama',
    hint: 'Jangan guna `rmdir` kerana folder ada kandungan. Gunakan `rm -r` atau `rm -rf`.',
    simOutput: '[Folder backup_lama beserta semua kandungannya berjaya dipadam]',
    explanation: 'Untuk memadam folder yang mempunyai kandungan, gunakan `rm -r <folder>` atau `rm -rf <foldername>` (Slaid 45).'
  }
];

/* --------------------------------------------------------------------------
   4. SOALAN STRUKTUR & ESEI SITUASI (Termasuk Soalan Rasmi Slaid 11, 23, 47)
   -------------------------------------------------------------------------- */
const STRUCTURED_QUESTIONS = [
  {
    id: 'st1',
    badge: 'Soalan Rasmi Slaid 11 • CLO 3',
    marks: '8 Markah',
    question: 'Terangkan perbezaan antara KDE (Kubuntu) dan GNOME (Ubuntu) dari segi: (a) Default look, (b) Menu navigation, (c) File Browser Preferences, dan (d) Change mode.'
  },
  {
    id: 'st2',
    badge: 'Soalan Rasmi Slaid 23 • CLO 2',
    marks: '6 Markah',
    question: '(a) Jelaskan apakah yang dimaksudkan dengan File System Hierarchy Standard (FHS) dan siapakah penyelenggaranya. (b) Apakah tanggungjawab fail khas `/dev/random`?'
  },
  {
    id: 'st3',
    badge: 'Soalan Rasmi Slaid 47 • CLO 2',
    marks: '6 Markah',
    question: 'Terangkan fungsi arahan: (a) `cd`, `ls`, dan `pwd`, serta (b) `cat`, `less`, `head`, dan `tail`.'
  },
  {
    id: 'st4',
    badge: 'Soalan Rasmi Slaid 47 • CLO 2',
    marks: '6 Markah',
    question: 'Apakah perbezaan antara cara mencipta direktori/folder menggunakan CLI berbanding Nautilus (GUI)? Berikan langkah atau contoh arahan bagi kedua-duanya.'
  },
  {
    id: 'st5',
    badge: 'Situasi KBAT • Sistem Fail • CLO 2',
    marks: '6 Markah',
    question: 'Situasi: Syarikat anda sedang menaik taraf pelayan daripada sistem fail Ext2 kepada Ext3, dan ada jurutera mencadangkan ReiserFS. Bandingkan ketiga-tiga sistem fail ini dan berikan cadangan terbaik sekiranya pelayan memerlukan sokongan kuota pengguna dan ketahanan terhadap gangguan kuasa.'
  },
  {
    id: 'st6',
    badge: 'Situasi KBAT • Manipulasi Fail • CLO 2',
    marks: '6 Markah',
    question: 'Situasi: Anda perlu memindahkan fail `draf1` ke dalam folder `arkib` sambil menamakannya semula sebagai `laporan_akhir`, dan juga menyalin fail penting `dns3b` ke `rekod_polis` secara selamat. Tulis arahan yang sesuai dan jelaskan mengapa pilihan `-i` sangat penting dalam Linux CLI.'
  }
];

/* --------------------------------------------------------------------------
   5. KAD IMBAS (20 Flashcards) & JADUAL RINGKASAN (Cheatsheets)
   -------------------------------------------------------------------------- */
const FLASHCARDS = [
  { topic: 'gui-xwin', slide: 'Slaid 4', q: 'Apakah maksud X Windows secara konsep?', a: 'Asas kepada kebanyakan GUI pada UNIX; berasaskan protokol rangkaian supaya atur cara boleh berjalan pada satu komputer tetapi dipaparkan pada komputer lain (versi grafik bagi Telnet).' },
  { topic: 'gui-xwin', slide: 'Slaid 5', q: 'Bezakan Stacking vs Tiling Window Manager.', a: 'Stacking: Merender tetingkap satu demi satu pada koordinat tertentu (tradisional, boleh bertindih).\nTiling: Menyusun skrin kepada bingkai yang saling tidak bertindih (mutually non-overlapping frames).' },
  { topic: 'gui-xwin', slide: 'Slaid 5–6', q: 'Apakah Virtual vs Compositing Window Manager?', a: 'Virtual: Guna skrin maya beresolusi melebihi monitor fizikal (desktop maya 2D dengan viewport).\nCompositing: Kelihatan serupa dengan stacking window manager kepada pengguna (dengan kesan grafik tambahan).' },
  { topic: 'desktop-env', slide: 'Slaid 7', q: 'Default Look: KDE (Kubuntu) vs GNOME (Ubuntu)?', a: 'KDE: Biru & kelabu, 1 toolbar di bawah, 1 menu utama.\nGNOME: Kelabu gelap & ungu, 2 toolbar (atas & bawah).' },
  { topic: 'desktop-env', slide: 'Slaid 8', q: 'Menu Navigation: KDE vs GNOME?', a: 'KDE: Menggunakan kmenu + butang navigasi pantas berbentuk folder.\nGNOME: Membahagikan menu kepada 3 submenu: Applications, Places, dan System.' },
  { topic: 'desktop-env', slide: 'Slaid 9–10', q: 'File Browser Preferences & Change Mode: KDE vs GNOME?', a: 'File Browser: KDE (5 pilihan utama), GNOME (6 pilihan utama).\nChange Mode: KDE perlu klik Apply/Save (mirip Windows); GNOME berkuat kuasa serta-merta.' },
  { topic: 'open-apps', slide: 'Slaid 12–13', q: 'Senaraikan contoh aplikasi: Office, Web, E-mail, dan Graphical Editor.', a: 'Office: OpenOffice.org\nWeb: Google Chrome, Mozilla Firefox\nE-mail: Thunderbird, Spicebird\nGraphical Editor: GIMP, Inkscape, Digikam, K-3D, Jpatch, Bryce.' },
  { topic: 'open-apps', slide: 'Slaid 14', q: 'Apakah contoh Entertainment Application dalam nota Slaid 14?', a: 'IDL (Interactive Data Language), Megahedron, Tecplot 7.0, VariCAD, VARKON, XVScan.' },
  { topic: 'fhs-dev', slide: 'Slaid 16', q: 'Apakah FHS dan siapa yang menyelenggaranya?', a: 'File System Hierarchy Standard mentakrifkan direktori utama & kandungannya dalam Linux (lanjutan BSD Unix). Diselenggara oleh Linux Foundation (HP, Red Hat, IBM, Dell).' },
  { topic: 'fhs-dev', slide: 'Slaid 17–18', q: 'Apakah keperluan root ("/") dan direktori mana boleh di partisi lain?', a: 'Root ("/") mesti cukup untuk boot, restore, recover, dan/atau repair sistem.\nDirektori /usr, /opt, dan /var direka supaya boleh diletakkan pada partisi/sistem fail lain.' },
  { topic: 'fhs-dev', slide: 'Slaid 20', q: 'Apakah fungsi `/dev/random`?', a: 'Fail khas penjana nombor rawak / pseudorawak yang mengakses hingar persekitaran (environmental noise) daripada pemacu peranti dan sumber lain.' },
  { topic: 'fhs-dev', slide: 'Slaid 21–22', q: 'Bezakan Major Number, Minor Number, Character Device & Block Device.', a: 'Major: Mengenal pasti device driver.\nMinor: Mengenal pasti peranti tertentu di bawah driver itu.\nDua jenis fail peranti: Character devices & Block devices. Contoh: /dev/sdb6 (drive b, partition 6).' },
  { topic: 'filesystems', slide: 'Slaid 25–26', q: 'Apakah ciri utama Ext2?', a: 'Data disimpan dalam data blocks (purata membazir separuh blok per fail). Setiap fail diterangkan oleh satu inode unik yang disimpan dalam inode tables.' },
  { topic: 'filesystems', slide: 'Slaid 27', q: 'Apakah kelebihan utama Ext3?', a: 'Ext2 yang ditambah keupayaan journalling. Meningkatkan reliability dan menghapuskan keperluan menyemak sistem fail selepas unclean shutdown. Lalai bagi Debian.' },
  { topic: 'filesystems', slide: 'Slaid 28', q: 'Apakah fakta utama ReiserFS & maksud Journaling?', a: 'Direka oleh Namesys diketuai Hans Reiser; disokong di Linux TANPA sokongan kuota; lalai pada Elive, Xandros, Linspire, GoboLinux, Yoper.\nJournaling: Menjejak perubahan dalam journal (circular log).' },
  { topic: 'cli-commands', slide: 'Slaid 31–34', q: 'Apakah fungsi `cd -`, `cd ~`, `cd ..`, `ls -l`, `ls -a`, dan `pwd`?', a: 'cd -: undo (direktori sebelumnya) | cd ~: home | cd ..: naik 1 tahap.\nls -l: papar terperinci | ls -a: termasuk fail tersembunyi.\npwd: print working directory.' },
  { topic: 'cli-commands', slide: 'Slaid 35', q: 'Apakah 3 nilai cap masa fail dalam Ext2 (`touch`)?', a: 'atime (masa capaian terakhir), mtime (masa pengubahsuaian terakhir), ctime (masa perubahan terakhir pada inode fail).' },
  { topic: 'cli-commands', slide: 'Slaid 37–38', q: 'Bezakan `cat`, `less`, `head`, dan `tail`.', a: 'cat: papar seluruh fail (> tulis ganti, >> tambah).\nless: papar 1 skrin pada satu masa + carian.\nhead: baris awal (10 lalai, cth head -5).\ntail: baris akhir (cth tail -4).' },
  { topic: 'cli-commands', slide: 'Slaid 40–42', q: 'Apakah fungsi `cp -i`, `mv file1 dir1/file2`, `mkdir -p`, dan `mkdir -m 755`?', a: 'cp -i: salin secara interaktif (tanya sebelum overwrite).\nmv file1 dir1/file2: pindah dan namakan semula.\nmkdir -p parent/sub: cipta induk & subdirektori.\nmkdir -m 755: cipta dengan kebenaran 755.' },
  { topic: 'cli-commands', slide: 'Slaid 45', q: 'Bezakan `rm <file>`, `rm *.txt`, `rmdir <folder>`, `rm -r`, dan `rm -rf`.', a: 'rm <file>: padam fail | rm *.txt: padam semua .txt.\nrmdir: padam folder KOSONG sahaja.\nrm -r / rm -rf: padam folder yang MEMPUNYAI kandungan.' }
];

const CHEATSHEETS = [
  {
    title: 'Perbandingan KDE (Kubuntu) vs GNOME (Ubuntu)',
    slides: 'Slaid 7–10',
    headers: ['Aspek', 'KDE (Kubuntu)', 'GNOME (Ubuntu)'],
    rows: [
      ['Default Look', 'Biru & kelabu; 1 toolbar di bawah; 1 menu utama', 'Kelabu gelap & ungu; 2 toolbar (atas & bawah)'],
      ['Menu Navigation', 'kmenu untuk semua program; butang navigasi pantas berbentuk folder', '3 submenu: Applications, Places, System (boleh tukar ke 1 butang)'],
      ['File Browser Preferences', '5 pilihan utama + banyak pilihan kecil (reputasi agak mengelirukan)', '6 pilihan utama + pilihan kecil (dianggap lebih ringkas)'],
      ['Change Mode', 'Perlu klik Apply atau Save (lebih mirip Windows)', 'Berkuat kuasa serta-merta ketika pilihan baharu dipilih']
    ]
  },
  {
    title: 'Jenis X Windows (Window Managers)',
    slides: 'Slaid 5–6',
    headers: ['Jenis', 'Huraian Ringkas'],
    rows: [
      ['Stacking', 'Merender tetingkap satu demi satu pada koordinat tertentu (pendekatan tradisional).'],
      ['Tiling', 'Menyusun skrin kepada bingkai-bingkai yang tidak bertindih (mutually non-overlapping frames).'],
      ['Virtual', 'Guna skrin maya dengan resolusi lebih tinggi daripada monitor/display adapter (desktop maya 2D + viewport).'],
      ['Compositing', 'Kelihatan serupa dengan stacking window manager kepada pengguna (dengan pengkompositan grafik).']
    ]
  },
  {
    title: 'Sistem Fail Biasa dalam Linux',
    slides: 'Slaid 24–28',
    headers: ['Sistem Fail', 'Ciri Utama & Nota Penting'],
    rows: [
      ['Ext2 (Second Extended)', 'Simpan data dalam data blocks (purata bazir separuh blok/fail). Guna struktur inode unik dalam inode tables. Tiada journaling.'],
      ['Ext3 (Third Extended)', 'Ext2 + keupayaan journalling. Tingkatkan reliability & elak semakan sistem fail selepas unclean shutdown. Lalai bagi Debian.'],
      ['ReiserFS', 'Sistem fail journaling (circular log) oleh Namesys (Hans Reiser). Disokong di Linux TANPA sokongan kuota. Lalai pada Elive, Xandros, Linspire, GoboLinux, Yoper.']
    ]
  },
  {
    title: 'Rujukan Pantas Arahan Asas Linux (CLI)',
    slides: 'Slaid 30–45',
    headers: ['Arahan', 'Sintaks / Contoh', 'Fungsi'],
    rows: [
      ['cd', 'cd /path | cd - | cd ~ | cd ..', 'Tukar direktori: laluan mutlak | undo | home | naik 1 langkah'],
      ['ls', 'ls | ls -l | ls -a', 'Senarai biasa | perincian penuh | termasuk fail tersembunyi'],
      ['pwd', 'pwd', 'Print Working Directory (cetak lokasi direktori semasa)'],
      ['touch', 'touch nama_fail', 'Ubah cap masa (atime/mtime/ctime) atau cipta fail kosong jika belum wujud'],
      ['cat / less', 'cat a >> b | cat a > b | less new.txt', 'Papar fail (>> tambah, > tulis ganti) | papar 1 skrin pada satu masa + cari'],
      ['head / tail', 'head -5 fail | tail -4 fail', 'Papar baris awal (10 lalai) | papar baris akhir dari hujung fail'],
      ['cp', 'cp -i f1 f2 | cp f1 f2 dir1', 'Salin fail (-i interaktif tanya sebelum overwrite); salin banyak fail ke 1 dir'],
      ['mv', 'mv f1 f2 | mv f1 dir1/f2', 'Namakan semula atau pindah fail (serta pindah + nama semula)'],
      ['mkdir', 'mkdir FP501 | mkdir -p a/b | mkdir -m 755 d', 'Cipta direktori | cipta induk & sub | cipta dengan kebenaran 755'],
      ['rm / rmdir', 'rm f | rm *.txt | rmdir d | rm -rf d', 'Padam fail | semua .txt | folder kosong | folder berisi']
    ]
  }
];
