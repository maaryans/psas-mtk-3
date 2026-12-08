import { LessonUnit } from '../types/mpi';

export const LESSON_UNITS: LessonUnit[] = [
  {
    iktpId: 'iktp-1.1.1',
    babId: 'bab-1',
    subbabCode: '1.1',
    title: 'Bilangan dan Lambang Bilangan Cacah sampai 1.000',
    apersepsi:
      'Pernahkah kamu melihat nomor rumah, harga makanan, atau label berat pada bungkus keripik di warung? Misalnya berat keripik singkong 613 gram dan kuaci 568 gram.',
    pertanyaanPemantik:
      'Bagaimana cara kita membaca angka 506 dan 560 agar tidak tertukar saat menyebutkan berat belanjaan?',
    tujuanSingkat:
      'Kamu akan mampu membilang kubus satuan, membaca nama bilangan, dan menuliskan lambang bilangan cacah sampai 1.000 dengan tepat.',
    prasyarat: 'Sudah bisa membaca bilangan 1 sampai 100 dan mengenal kelipatan seratus (100, 200, ..., 900).',
    konsepInti: [
      'Bilangan cacah 3 angka terdiri atas bagian ratusan, puluhan, dan satuan yang dibaca dari kiri ke kanan.',
      'Jika ada angka 0 di tengah (puluhan) seperti 202 atau 908, kata "puluh" tidak diucapkan: dibaca "dua ratus dua" dan "sembilan ratus delapan".',
      'Jika ada angka 0 di belakang seperti 340, dibaca "tiga ratus empat puluh".',
      '10 keping ratusan membentuk 1 kubus seribuan yang ditulis 1.000 dan dibaca "seribu".',
    ],
    contohKonkret: {
      judul: 'Membaca Model Kubus Satuan (Adaptasi Modul ASTS & ASAS)',
      soal: 'Terdapat 2 keping ratusan (masing-masing 100 kubus), 4 batang puluhan (masing-masing 10 kubus), dan 5 kubus satuan. Berapa lambang dan nama bilangannya?',
      langkah: [
        'Hitung keping ratusan: 2 keping = 200.',
        'Hitung batang puluhan: 4 batang = 40.',
        'Hitung kubus satuan: 5 kubus = 5.',
        'Gabungkan: 200 + 40 + 5 = 245, dibaca "dua ratus empat puluh lima".',
      ],
      jawaban: '245 (dua ratus empat puluh lima)',
      sumber: 'Adaptasi soal Asesmen Sumatif Akhir Semester hal. 61 & Asesmen Sumatif Bab 1 hal. 19.',
    },
    miskonsepsiUmum: {
      salahPaham: 'Menulis "sembilan ratus delapan" menjadi 98 atau 9008, serta membaca 202 sebagai "dua ratus dua puluh".',
      pelurusan:
        'Bilangan ratusan selalu punya tepat 3 angka! "Sembilan ratus delapan" berarti 9 ratusan, 0 puluhan, 8 satuan → 908.',
    },
    aktivitasMemahami: 'Gunakan Lab Kubus Satuan untuk menyusun angka 245, 569, dan 908 serta amati perubahan gambarnya.',
    aktivitasMengaplikasi: 'Baca berat camilan Deni (568 g, 345 g, 432 g, 613 g, 598 g) lalu tuliskan nama bilangannya.',
    aktivitasMerefleksi: 'Tuliskan satu bilangan ratusan yang memiliki angka nol di tengah, lalu ucapkan dengan suara lantang!',
    slides: [
      {
        title: 'Mengenal Kubus Satuan sampai 1.000',
        narration:
          'Halo teman-teman! Satu kubus kecil bernilai satu satuan. Sepuluh kubus disusun menjadi satu batang puluhan. Sepuluh batang digabung menjadi satu papan ratusan. Dua papan ratusan, empat batang puluhan, dan lima satuan membentuk bilangan 245!',
        keyFormula: '200 + 40 + 5 = 245',
        visualHint: { kind: 'dienes', value: 245, caption: '2 ratusan + 4 puluhan + 5 satuan' },
      },
      {
        title: 'Hati-hati dengan Angka Nol di Tengah',
        narration:
          'Bagaimana jika tidak ada batang puluhan? Misalnya pada bilangan 202 atau 908. Angka nol tetap ditulis di tengah sebagai penjaga tempat puluhan, tetapi kata puluh tidak dibaca. Jadi 908 dibaca sembilan ratus delapan.',
        keyFormula: '908 = 900 + 0 + 8 → sembilan ratus delapan',
        visualHint: { kind: 'dienes', value: 908, caption: '9 ratusan + 0 puluhan + 8 satuan' },
      },
    ],
    formativeCheck: {
      question: 'Lambang bilangan dari "lima ratus enam puluh sembilan" adalah ....',
      options: ['596', '569', '509', '659'],
      correctIndex: 1,
      explanation: 'Lima ratus (500) + enam puluh (60) + sembilan (9) = 569.',
    },
    rangkuman: 'Bilangan cacah tiga angka ditulis dengan urutan ratusan–puluhan–satuan. Angka nol tetap ditulis agar nilai tempatnya tidak bergeser.',
    remedial: 'Latihan memasangkan keping ratusan, puluhan, dan satuan dengan angka 3 digit di Lab Virtual.',
    pengayaan: 'Coba tulis lambang bilangan dari "seribu" dan temukan bilangan 3 angka yang semua angkanya sama.',
    visual: { kind: 'dienes', value: 245, caption: 'Model Kubus Satuan: 245' },
  },
  {
    iktpId: 'iktp-1.2.1',
    babId: 'bab-1',
    subbabCode: '1.2',
    title: 'Nilai Tempat Bilangan Cacah sampai 1.000',
    apersepsi:
      'Angka 5 pada bilangan 532 dan 352 bentuknya sama-sama angka 5. Namun apakah nilainya sama? Tentu berbeda!',
    pertanyaanPemantik:
      'Pada tinggi tiang bendera 532 cm, mana angka yang menunjukkan ratusan, puluhan, dan satuan?',
    tujuanSingkat:
      'Kamu akan mampu menentukan nilai tempat (ratusan, puluhan, satuan) dan nilai angka pada bilangan cacah sampai 1.000.',
    prasyarat: 'Sudah mampu membaca dan menulis lambang bilangan 3 angka.',
    konsepInti: [
      'Pada bilangan 3 angka (abc): angka paling kiri (a) menempati nilai tempat RATUSAN (bernilai a × 100).',
      'Angka di tengah (b) menempati nilai tempat PULUHAN (bernilai b × 10).',
      'Angka paling kanan (c) menempati nilai tempat SATUAN (bernilai c × 1).',
      'Posisi angka sangat menentukan besar kecilnya nilai bilangan.',
    ],
    contohKonkret: {
      judul: 'Nilai Tempat Tinggi Tiang Bendera SD Nusantara (Modul Hal. 19)',
      soal: 'Tinggi tiang bendera di SD Nusantara adalah 532 sentimeter. Tentukan nilai tempat bilangan 532!',
      langkah: [
        'Angka 5 berada paling kiri → 5 ratusan (nilainya 500).',
        'Angka 3 berada di tengah → 3 puluhan (nilainya 30).',
        'Angka 2 berada paling kanan → 2 satuan (nilainya 2).',
      ],
      jawaban: '5 ratusan, 3 puluhan, 2 satuan',
      sumber: 'Modul Asesmen Sumatif Bab 1 hal. 19 no. 2.',
    },
    miskonsepsiUmum: {
      salahPaham: 'Tertukar urutan membaca nilai tempat, misalnya mengira 455 terdiri atas "4 puluhan, 5 ratusan, 5 satuan" (seperti jebakan di Modul hal. 62).',
      pelurusan:
        'Selalu baca dari kiri ke kanan: Ratusan – Puluhan – Satuan (Ra-Pu-Sa). Posisi paling kiri pada bilangan 3 digit selalu ratusan!',
    },
    aktivitasMemahami: 'Ubah posisi angka 3, 5, 2 di Lab Nilai Tempat dan lihat perubahan kubus ratusan–puluhan–satuan.',
    aktivitasMengaplikasi: 'Tentukan nilai tempat telur ayam Pak Tono (Senin 187 butir, Jumat 365 butir, Sabtu 204 butir).',
    aktivitasMerefleksi: 'Jelaskan dengan bahasamu sendiri perbedaan antara angka 6 pada 651 dan 365!',
    slides: [
      {
        title: 'Rumah Nilai Tempat: Ra - Pu - Sa',
        narration:
          'Bayangkan ada tiga kamar berurutan dari kiri ke kanan: kamar Ratusan, kamar Puluhan, dan kamar Satuan. Pada bilangan 532, angka 5 tinggal di kamar ratusan, angka 3 di kamar puluhan, dan angka 2 di kamar satuan.',
        keyFormula: '532 = 5 ratusan + 3 puluhan + 2 satuan',
        visualHint: { kind: 'dienes', value: 532, caption: '532 cm tinggi tiang bendera' },
      },
      {
        title: 'Waspada Urutan Terbalik!',
        narration:
          'Saat membaca soal Benar atau Salah, perhatikan urutannya baik-baik! Jangan sampai tertukar antara 4 ratusan 5 puluhan dengan 4 puluhan 5 ratusan.',
        keyFormula: '455 = 4 ratusan + 5 puluhan + 5 satuan',
      },
    ],
    formativeCheck: {
      question: 'Pada bilangan 567, angka 6 menempati nilai tempat ....',
      options: ['ratusan', 'puluhan', 'satuan', 'ribuan'],
      correctIndex: 1,
      explanation: '5 menempati ratusan, 6 di tengah menempati puluhan (nilainya 60), dan 7 menempati satuan.',
    },
    rangkuman: 'Urutan nilai tempat bilangan 3 angka dari kiri ke kanan adalah ratusan, puluhan, dan satuan.',
    remedial: 'Gunakan tabel 3 kolom (Ratusan | Puluhan | Satuan) saat menguraikan bilangan.',
    pengayaan: 'Susunlah bilangan terbesar dan terkecil yang dapat dibuat dari angka 2, 7, dan 5!',
    visual: { kind: 'dienes', value: 532, caption: '5 ratusan · 3 puluhan · 2 satuan' },
  },
  {
    iktpId: 'iktp-1.3.1',
    babId: 'bab-1',
    subbabCode: '1.3',
    title: 'Membandingkan dan Mengurutkan Bilangan Cacah sampai 1.000',
    apersepsi:
      'Anisa memiliki 211 ikan hias dan Hasan memiliki 301 ikan hias. Siapakah yang memiliki ikan hias lebih banyak?',
    pertanyaanPemantik:
      'Bagaimana cara membandingkan 351 dan 345 yang angka ratusannya sama-sama 3?',
    tujuanSingkat:
      'Kamu akan mampu membandingkan dua bilangan menggunakan tanda <, >, = dan mengurutkan bilangan dari yang terkecil atau terbesar.',
    prasyarat: 'Memahami nilai tempat ratusan, puluhan, dan satuan.',
    konsepInti: [
      'Langkah 1: Bandingkan angka RATUSAN terlebih dahulu. Yang ratusannya lebih besar pasti lebih besar.',
      'Langkah 2: Jika angka ratusan sama, bandingkan angka PULUHAN.',
      'Langkah 3: Jika angka puluhan juga sama, bandingkan angka SATUAN.',
      'Simbol: ">" artinya lebih dari, "<" artinya kurang dari, "=" artinya sama dengan. Ingat mulut buaya selalu terbuka ke arah bilangan yang lebih besar!',
    ],
    contohKonkret: {
      judul: 'Membandingkan 351 dan 345 (Modul Hal. 19)',
      soal: 'Tanda pembanding yang tepat untuk 351 ... 345 adalah ....',
      langkah: [
        'Lihat ratusan: sama-sama 3 (300).',
        'Lihat puluhan: 5 puluhan (50) lebih besar daripada 4 puluhan (40).',
        'Jadi 351 lebih dari 345, ditulis 351 > 345.',
      ],
      jawaban: '>',
      sumber: 'Modul Asesmen Sumatif Bab 1 hal. 19 no. 4 & ASAS hal. 64 no. 4.',
    },
    miskonsepsiUmum: {
      salahPaham: 'Tertukar tanda "<" dan ">", atau terburu-buru melihat angka satuan (misal mengira 299 > 301 karena angka 9 lebih besar dari 1).',
      pelurusan:
        'Selalu bandingkan mulai dari kiri (ratusan)! Dan ingat: ujung runcing menunjuk ke bilangan KECIL, mulut terbuka menghadap bilangan BESAR.',
    },
    aktivitasMemahami: 'Uji berbagai pasangan bilangan pada Flowchart & Timbangan Perbandingan di Lab Virtual.',
    aktivitasMengaplikasi: 'Urutkan bilangan 315, 421, 145 dari yang terkecil (Modul hal. 64) dan kue Bu Kadek dari terbanyak.',
    aktivitasMerefleksi: 'Tuliskan trik milikmu sendiri agar tidak pernah tertukar antara tanda < dan >!',
    slides: [
      {
        title: 'Bandingkan dari Kiri ke Kanan',
        narration:
          'Untuk membandingkan dua bilangan tiga angka, selalu mulai dari kamar paling kiri yaitu ratusan! Pada 351 dan 345, ratusannya sama-sama 3. Maka kita maju ke kamar puluhan: 5 lebih besar daripada 4. Jadi 351 lebih dari 345.',
        keyFormula: '351 > 345  (karena 5 puluhan > 4 puluhan)',
      },
      {
        title: 'Trik Mulut Terbuka',
        narration:
          'Simbol lebih dari (>) membuka mulut ke kiri, simbol kurang dari (<) membuka mulut ke kanan. Mulutnya selalu menghadap bilangan yang lebih besar!',
        keyFormula: '145 < 315 < 421',
      },
    ],
    formativeCheck: {
      question: 'Urutan bilangan 315, 421, 145 dari yang paling kecil adalah ....',
      options: ['315, 145, 421', '145, 315, 421', '421, 315, 145', '145, 421, 315'],
      correctIndex: 1,
      explanation: 'Bandingkan ratusan: 1 ratusan (145) < 3 ratusan (315) < 4 ratusan (421).',
    },
    rangkuman: 'Bandingkan bilangan berurutan dari ratusan, puluhan, lalu satuan. Gunakan > (lebih dari), < (kurang dari), atau = (sama dengan).',
    remedial: 'Tulis dua bilangan sejajar atas-bawah lalu lingkari angka pertama dari kiri yang berbeda.',
    pengayaan: 'Urutkan 5 tinggi pohon di halaman Alya (312, 512, 212, 412, 612) dari yang paling tinggi!',
  },
  {
    iktpId: 'iktp-1.4.1',
    babId: 'bab-1',
    subbabCode: '1.4',
    title: 'Penjumlahan Bilangan Cacah sampai 100',
    apersepsi:
      'Bu Nisa membeli 22 buah jeruk. Di rumah masih ada 18 buah jeruk. Berapa banyak jeruk Bu Nisa seluruhnya?',
    pertanyaanPemantik:
      'Apa yang harus dilakukan jika penjumlahan angka satuan menghasilkan 10 atau lebih, misalnya 2 + 8 atau 8 + 7?',
    tujuanSingkat:
      'Kamu akan mampu menjumlahkan dua bilangan cacah dengan hasil sampai 100, baik tanpa menyimpan maupun dengan teknik menyimpan.',
    prasyarat: 'Penjumlahan bilangan 1 sampai 20 dan nilai tempat puluhan–satuan.',
    konsepInti: [
      'Susun kedua bilangan sejajar: satuan lurus dengan satuan, puluhan lurus dengan puluhan.',
      'Jumlahkan dari kolom SATUAN (sebelah kanan) terlebih dahulu.',
      'Jika hasil satuan < 10, langsung tulis. Jika hasil satuan ≥ 10 (misal 15), tulis 5 di satuan dan SIMPAN 1 puluhan ke kolom puluhan.',
      'Terakhir, jumlahkan semua angka pada kolom puluhan termasuk simpanannya.',
    ],
    contohKonkret: {
      judul: 'Penjumlahan dengan Teknik Menyimpan (Modul ASAS & ASTS)',
      soal: 'Hitung hasil dari 38 + 57!',
      langkah: [
        'Satuan: 8 + 7 = 15. Tulis 5 di satuan, simpan 1 di puluhan.',
        'Puluhan: 1 (simpanan) + 3 + 5 = 9.',
        'Gabungkan puluhan dan satuan: 95.',
      ],
      jawaban: '95',
      sumber: 'Modul ASTS hal. 42 Uraian no. 3b (38 + 57 = 95) & hal. 22 no. 4 (22 + 18 = 40).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Lupa menambahkan angka 1 simpanan di kolom puluhan, misalnya 22 + 18 ditulis 30 padahal seharusnya 40, atau menulis 15 langsung di tengah menjadi 815.',
      pelurusan:
        'Setiap 10 satuan ditukar menjadi 1 batang puluhan! Selalu tulis angka simpanan kecil di atas kolom puluhan agar tidak terlupa.',
    },
    aktivitasMemahami: 'Gabungkan blok puluhan dan satuan pada simulasi penjumlahan dan amati pertukaran 10 satuan menjadi 1 puluhan.',
    aktivitasMengaplikasi: 'Selesaikan penjumlahan jeruk Bu Nisa (22 + 18), rambutan Anita (39 + 20), dan 56 + 21.',
    aktivitasMerefleksi: 'Kapan kita harus menyimpan 1 puluhan saat menjumlahkan dua bilangan?',
    slides: [
      {
        title: 'Mulai dari Satuan, Bukan Puluhan!',
        narration:
          'Saat menjumlahkan bersusun seperti 38 ditambah 57, kita wajib mulai dari sebelah kanan yaitu satuan. 8 ditambah 7 sama dengan 15. Angka 5 tetap di satuan, dan 1 puluhan kita titipkan ke kolom puluhan!',
        keyFormula: '38 + 57 = (30+50) + (8+7) = 80 + 15 = 95',
      },
      {
        title: 'Jangan Lupa Simpanan!',
        narration:
          'Di kolom puluhan kita hitung: 1 simpanan ditambah 3 ditambah 5 sama dengan 9. Jadi hasil akhirnya adalah 95.',
        keyFormula: '22 + 18 = 40   |   56 + 21 = 77',
      },
    ],
    formativeCheck: {
      question: 'Bu Nisa membeli 22 jeruk, lalu di rumah sudah ada 18 jeruk. Banyak jeruk Bu Nisa sekarang adalah ....',
      options: ['30', '38', '40', '42'],
      correctIndex: 2,
      explanation: 'Satuan: 2 + 8 = 10 (tulis 0, simpan 1). Puluhan: 1 + 2 + 1 = 4. Jadi 40.',
    },
    rangkuman: 'Penjumlahan bersusun dikerjakan dari satuan ke puluhan. Bila satuan berjumlah 10 atau lebih, simpan 1 ke kolom puluhan.',
    remedial: 'Latih penjumlahan pasangan bilangan pembuat 10 (1+9, 2+8, 3+7, 4+6, 5+5).',
    pengayaan: 'Temukan dua pasang bilangan berbeda yang hasil penjumlahannya sama dengan 54!',
  },
  {
    iktpId: 'iktp-1.5.1',
    babId: 'bab-1',
    subbabCode: '1.5',
    title: 'Pengurangan Bilangan Cacah sampai 100',
    apersepsi:
      'Yuki membeli 55 buah duku, lalu memberikan 27 buah kepada adiknya. Bagaimana cara menghitung sisa duku Yuki jika 5 satuan tidak cukup dikurangi 7?',
    pertanyaanPemantik:
      'Bagaimana cara melakukan teknik meminjam pada pengurangan 74 - 25 atau 55 - 27?',
    tujuanSingkat:
      'Kamu akan mampu menghitung pengurangan bilangan cacah sampai 100 termasuk dengan teknik meminjam dan mencari selisih.',
    prasyarat: 'Menguasai pengurangan dasar 1–20 dan memahami bahwa 1 puluhan = 10 satuan.',
    konsepInti: [
      'Susun bilangan sejajar antara satuan dan puluhan. Kurangkan mulai dari kolom SATUAN.',
      'Jika angka satuan atas lebih kecil dari bawah (misal 4 - 5 pada 74 - 25), PINJAM 1 puluhan dari kolom puluhan.',
      '1 puluhan berubah menjadi 10 satuan sehingga satuan atas menjadi 10 + 4 = 14, sedangkan puluhan berkurang 1 (7 menjadi 6).',
      'Kata "selisih" dalam soal cerita berarti bilangan besar dikurangi bilangan kecil.',
    ],
    contohKonkret: {
      judul: 'Pengurangan Teknik Meminjam (Modul Hal. 19 & 22)',
      soal: 'Hitunglah hasil dari 74 - 25!',
      langkah: [
        'Satuan: 4 tidak bisa dikurangi 5. Pinjam 1 puluhan dari 7, sehingga 7 menjadi 6 dan 4 menjadi 14.',
        'Hitung satuan: 14 - 5 = 9.',
        'Hitung puluhan: 6 - 2 = 4.',
        'Hasilnya adalah 49.',
      ],
      jawaban: '49',
      sumber: 'Modul Asesmen Sumatif Bab 1 hal. 19 no. 5 (74 - 25 = 49) & hal. 22 no. 4 (55 - 27 = 28).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Mengurangkan terbalik (bawah kurangi atas: 5 - 4 = 1) atau lupa mengurangi angka puluhan setelah dipinjam (menulis 74 - 25 = 59 padahal seharusnya 49).',
      pelurusan:
        'Tidak boleh membalik pengurangan! Coret angka puluhan yang dipinjam dan tulis sisa puluhannya di atas sebelum mengurang.',
    },
    aktivitasMemahami: 'Peragakan penukaran 1 puluhan menjadi 10 satuan pada soal 55 - 27.',
    aktivitasMengaplikasi: 'Hitung selisih kue kastengel (54) dan kue semprit (60) buatan Bu Kadek, serta sisa kupu-kupu (27 - 12).',
    aktivitasMerefleksi: 'Cara mengecek jawaban pengurangan: jumlahkan hasil dengan pengurang. Apakah kembali ke bilangan awal?',
    slides: [
      {
        title: 'Teknik Meminjam Saat Satuan Kurang',
        narration:
          'Pada soal 74 dikurangi 25, empat satuan tidak cukup dikurangi lima. Jangan dibalik menjadi lima kurang empat ya! Pinjamlah satu puluhan dari angka 7. Sekarang 7 menjadi 6, dan 4 menjadi 14.',
        keyFormula: '74 - 25  →  (60 + 14) - (20 + 5) = 40 + 9 = 49',
      },
      {
        title: 'Arti Kata Selisih',
        narration:
          'Jika soal menanyakan selisih dua bilangan, seperti selisih 60 kue semprit dan 54 kue kastengel, kurangkan bilangan terbesar dengan yang terkecil: 60 dikurangi 54 sama dengan 6.',
        keyFormula: 'Selisih = Bilangan Besar - Bilangan Kecil',
      },
    ],
    formativeCheck: {
      question: 'Yuki membeli 55 buah duku dan memberikan 27 buah kepada adiknya. Sisa duku Yuki adalah ....',
      options: ['38', '32', '28', '22'],
      correctIndex: 2,
      explanation: 'Pinjam 1 puluhan dari 5 menjadi 4 puluhan dan 15 satuan. 15 - 7 = 8, 4 - 2 = 2. Jadi 28.',
    },
    rangkuman: 'Kurangkan dari satuan. Jika satuan atas lebih kecil, pinjam 1 puluhan (= 10 satuan) dan kurangi angka puluhan asal sebesar 1.',
    remedial: 'Gunakan kancing atau kubus untuk memecah 1 batang puluhan menjadi 10 kubus satuan.',
    pengayaan: 'Coba periksa apakah 49 + 25 = 74? Gunakan penjumlahan untuk menguji setiap hasil penguranganmu!',
  },
  {
    iktpId: 'iktp-1.6.1',
    babId: 'bab-1',
    subbabCode: '1.6',
    title: 'Perkalian Bilangan Cacah sampai 100',
    apersepsi:
      'Di taman ada 4 kandang kelinci. Setiap kandang berisi 6 ekor kelinci. Bagaimana cara menghitung jumlah semua kelinci dengan cepat?',
    pertanyaanPemantik:
      'Apakah gambar 5 kelompok apel masing-masing 4 apel ditulis 5 × 4 atau 4 × 5?',
    tujuanSingkat:
      'Kamu akan mampu menuliskan bentuk perkalian dari gambar pengelompokan dan menghitung hasil perkalian sampai 100.',
    prasyarat: 'Penjumlahan berulang bilangan yang sama.',
    konsepInti: [
      'Perkalian adalah penjumlahan berulang dari bilangan yang sama.',
      'Bentuk a × b berarti ada "a kelompok", dan setiap kelompok berisi "b benda" (b + b + ... sebanyak a kali).',
      'Contoh: 5 kelompok apel @ 4 apel = 4 + 4 + 4 + 4 + 4 = 5 × 4 = 20.',
      'Untuk perkalian 2 angka seperti 12 × 5, dapat diuraikan: (10 × 5) + (2 × 5) = 50 + 10 = 60.',
    ],
    contohKonkret: {
      judul: 'Perkalian Kelompok Apel & Jajanan (Modul Hal. 19 & 63)',
      soal: 'Ada 5 kotak berisi apel, masing-masing kotak berisi 4 apel. Tuliskan bentuk perkalian dan hasilnya!',
      langkah: [
        'Banyak kelompok (kotak) = 5.',
        'Isi setiap kelompok = 4 apel.',
        'Penjumlahan berulang: 4 + 4 + 4 + 4 + 4 = 20.',
        'Bentuk perkalian: 5 × 4 = 20.',
      ],
      jawaban: '5 × 4 = 20',
      sumber: 'Modul hal. 19 no. 3, ASTS hal. 38 no. 3 (4 × 6), dan ASAS hal. 63 (jajanan Leo).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Menukar makna 5 × 4 dengan 4 × 5 saat membaca gambar kelompok (walaupun hasilnya sama-sama 20, konsep wadah × isi berbeda!).',
      pelurusan:
        'Ingat selalu aturan: Wadah × Isi! Hitung dulu berapa wadah/kelompoknya (depan), baru kali isi tiap wadah (belakang).',
    },
    aktivitasMemahami: 'Amati 5 kelompok apel @ 4 apel dan ubah jumlah kelompok atau isinya untuk melihat pola perkalian.',
    aktivitasMengaplikasi: 'Hitung jajanan Leo dari Paman: 3 bungkus permen @ 18, 6 cokelat @ 9, 8 keripik @ 12, 2 bakpia @ 25.',
    aktivitasMerefleksi: 'Jelaskan mengapa 3 × 10 sama dengan 10 + 10 + 10 = 30!',
    slides: [
      {
        title: 'Aturan Wadah × Isi',
        narration:
          'Lihat gambar apel ini! Ada 5 kotak, dan setiap kotak berisi 4 buah apel. Karena ada 5 kelompok berisi 4, maka kalimat perkaliannya adalah 5 dikali 4 sama dengan 20.',
        keyFormula: 'Wadah × Isi = 5 × 4 = 20',
        visualHint: { kind: 'groups', groups: 5, perGroup: 4, itemLabel: 'Apel dalam kotak', itemShape: 'apple' },
      },
      {
        title: 'Menghitung Perkalian Belasan',
        narration:
          'Bagaimana menghitung 12 dikali 5? Pecah saja 12 menjadi 10 dan 2. Sepuluh dikali 5 sama dengan 50, lalu dua dikali 5 sama dengan 10. Jumlahkan: 50 ditambah 10 sama dengan 60!',
        keyFormula: '12 × 5 = (10 × 5) + (2 × 5) = 50 + 10 = 60',
      },
    ],
    formativeCheck: {
      question: 'Ibu membeli 3 renceng sampo. Setiap renceng berisi 10 saset. Banyak sampo yang ibu beli adalah ....',
      options: ['13 saset', '20 saset', '30 saset', '40 saset'],
      correctIndex: 2,
      explanation: '3 renceng × 10 saset = 10 + 10 + 10 = 30 saset.',
    },
    rangkuman: 'Perkalian adalah penjumlahan berulang. Penulisan kalimat perkalian mengikuti pola: Banyak Kelompok × Isi Tiap Kelompok.',
    remedial: 'Gunakan gambar kelompok lingkaran dan tuliskan penjumlahan berulangnya terlebih dahulu.',
    pengayaan: 'Hitung total jajanan paman untuk Leo (3×18, 6×9, 8×12, 2×25) dan cari mana yang jumlahnya sama!',
    visual: { kind: 'groups', groups: 5, perGroup: 4, itemLabel: '5 kelompok × 4 apel', itemShape: 'apple' },
  },
  {
    iktpId: 'iktp-1.7.1',
    babId: 'bab-1',
    subbabCode: '1.7',
    title: 'Pembagian Bilangan Cacah sampai 100',
    apersepsi:
      'Bu Kadek membuat 40 kue sagu dan memasukkannya ke dalam 5 stoples sama banyak. Berapa isi setiap stoples?',
    pertanyaanPemantik:
      'Bagaimana cara membagi 75 ekor ikan lele ke dalam 3 ember secara sama rata?',
    tujuanSingkat:
      'Kamu akan mampu menyelesaikan pembagian bilangan cacah sampai 100 sebagai pengurangan berulang maupun kebalikan perkalian.',
    prasyarat: 'Menguasai pengurangan berulang dan perkalian dasar.',
    konsepInti: [
      'Pembagian adalah pengurangan berulang dengan bilangan yang sama sampai hasilnya 0, atau membagi benda sama rata ke dalam sejumlah wadah.',
      'Pembagian merupakan kebalikan dari perkalian: jika 5 × 8 = 40, maka 40 : 5 = 8 dan 40 : 8 = 5.',
      'Untuk bilangan puluhan besar seperti 75 : 3, pecah puluhan yang mudah dibagi: 75 = 60 + 15. Lalu (60 : 3) + (15 : 3) = 20 + 5 = 25.',
    ],
    contohKonkret: {
      judul: 'Panen Ikan Lele Ayah (Modul Hal. 22) & Stroberi Cika (Modul Hal. 61)',
      soal: 'Ayah memanen 75 ekor ikan lele dan diletakkan pada 3 ember sama banyak. Berapa ikan lele di setiap ember?',
      langkah: [
        'Kita perlu menghitung 75 : 3.',
        'Pecah 75 menjadi kelipatan 3 yang mudah: 60 dan 15.',
        '60 : 3 = 20, dan 15 : 3 = 5.',
        'Jumlahkan: 20 + 5 = 25 ekor ikan lele per ember.',
      ],
      jawaban: '25 ekor',
      sumber: 'Modul Uraian Bab 1 hal. 22 no. 5 (75 : 3 = 25) & ASAS hal. 61 no. 2 (40 : 4 = 10).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Menebak hasil pembagian tanpa mengecek perkaliannya (misalnya menganggap 65 : 5 = 11 seperti jebakan pada soal kue putri salju Bu Kadek).',
      pelurusan:
        'Selalu uji jawaban pembagian dengan mengalikan kembali! 11 × 5 = 55 (salah), sedangkan 13 × 5 = 65 (benar).',
    },
    aktivitasMemahami: 'Bagikan 40 stroberi satu per satu ke dalam 4 keranjang hingga habis.',
    aktivitasMengaplikasi: 'Selesaikan pembagian kue Bu Kadek (40 : 5, 65 : 5) dan pembagian mangga nenek (80 : 8).',
    aktivitasMerefleksi: 'Jika 48 kelereng dibagi ke dalam 8 stoples sama banyak, berapa isi tiap stoples dan apa kalimat perkaliannya?',
    slides: [
      {
        title: 'Membagi Sama Rata',
        narration:
          'Cika memiliki 40 buah stroberi yang akan dimasukkan ke dalam 4 keranjang sama banyak. Empat puluh dibagi empat sama dengan sepuluh stroberi di setiap keranjang!',
        keyFormula: '40 : 4 = 10   ↔   4 × 10 = 40',
        visualHint: { kind: 'groups', groups: 4, perGroup: 10, itemLabel: '4 keranjang × 10 stroberi', itemShape: 'strawberry' },
      },
      {
        title: 'Trik Membagi Bilangan Besar',
        narration:
          'Untuk membagi 75 dibagi 3, pecah saja 75 menjadi 60 ditambah 15. Enam puluh dibagi 3 hasilnya 20, lima belas dibagi 3 hasilnya 5. Jadi 75 dibagi 3 sama dengan 25!',
        keyFormula: '75 : 3 = (60 : 3) + (15 : 3) = 20 + 5 = 25',
      },
    ],
    formativeCheck: {
      question: 'Nenek memiliki 80 buah mangga untuk dibagikan sama rata kepada 8 tetangganya. Setiap tetangga menerima ....',
      options: ['8 buah', '10 buah', '12 buah', '16 buah'],
      correctIndex: 1,
      explanation: '80 : 8 = 10 karena 8 × 10 = 80.',
    },
    rangkuman: 'Pembagian adalah membagi sama rata atau pengurangan berulang hingga habis. Pembagian dapat dicek menggunakan perkalian.',
    remedial: 'Latihan pengurangan berulang untuk soal 30 : 6 = 30 - 6 - 6 - 6 - 6 - 6 = 0 (ada 5 kali pengurangan).',
    pengayaan: 'Temukan semua pembagian habis untuk 48 kelereng (dibagi 2, 4, 6, atau 8 stoples)!',
    visual: { kind: 'groups', groups: 4, perGroup: 10, itemLabel: '40 stroberi : 4 keranjang = 10', itemShape: 'strawberry' },
  },
  {
    iktpId: 'iktp-2.1.1',
    babId: 'bab-2',
    subbabCode: '2.1',
    title: 'Kalimat Matematika Berkaitan dengan Penjumlahan Bilangan Cacah',
    apersepsi:
      'Alea memiliki 18 boneka. Jumlah boneka Alea dan adiknya seluruhnya adalah 25 boneka. Berapa banyak boneka adik Alea?',
    pertanyaanPemantik:
      'Jika diketahui sebagian dan jumlah seluruhnya (18 + ... = 25), bagaimana menemukan bilangan yang masih kosong?',
    tujuanSingkat:
      'Kamu akan mampu menyusun kalimat matematika penjumlahan dari soal cerita dan menemukan bilangan yang belum diketahui.',
    prasyarat: 'Penjumlahan dan pengurangan bilangan cacah sampai 100.',
    konsepInti: [
      'Kalimat matematika penjumlahan berbentuk: Bagian 1 + Bagian 2 = Jumlah Total.',
      'Jika salah satu bagian tidak diketahui (misal 18 + ... = 25 atau ... + 21 = 30), kita mencarinya dengan mengurangkan Jumlah Total dengan bagian yang diketahui.',
      'Aturan cepat: Jika A + □ = C, maka □ = C - A.',
      'Bilangan yang belum diketahui dapat ditulis dengan kotak (...), atau huruf seperti n dan a.',
    ],
    contohKonkret: {
      judul: 'Boneka Alea & Kelereng Adi (Modul Hal. 32 & 41)',
      soal: 'Adi memiliki 31 kelereng. Ibnu memberi Adi beberapa kelereng sehingga kelereng Adi sekarang ada 62. Tentukan kalimat matematika dan nilai n!',
      langkah: [
        'Susun kalimat matematika: 31 + n = 62.',
        'Untuk mencari n, kurangkan jumlah akhir dengan kelereng awal: n = 62 - 31.',
        'Hitung: 62 - 31 = 31.',
      ],
      jawaban: 'Kalimat: 31 + n = 62; Nilai n = 31',
      sumber: 'Modul Asesmen Bab 2 hal. 32 no. 2 & ASTS hal. 42 no. 1–2.',
    },
    miskonsepsiUmum: {
      salahPaham: 'Menjumlahkan dua angka yang ada di soal karena melihat tanda tambah, misalnya pada 18 + ... = 25 malah menghitung 18 + 25 = 43!',
      pelurusan:
        'Perhatikan letak angka! Angka 25 berada di sebelah kanan tanda sama dengan (=), artinya 25 adalah JUMLAH TOTAL. Bagian tidak boleh lebih besar dari totalnya.',
    },
    aktivitasMemahami: 'Gunakan Timbangan Kalimat Matematika di Lab Virtual untuk menyeimbangkan sisi kiri (18 + ?) dan sisi kanan (25).',
    aktivitasMengaplikasi: 'Lengkapi kalimat matematika permen Lala & Adit, kelereng Ezel & Hafiz (18 + ... = 24), dan ayam Pak Bagus (37 + n = 67).',
    aktivitasMerefleksi: 'Mengapa untuk mengisi kotak kosong pada ... + 21 = 30 kita menggunakan pengurangan 30 - 21?',
    slides: [
      {
        title: 'Menemukan Kotak Misteri pada Penjumlahan',
        narration:
          'Alea punya 18 boneka. Bersama boneka adiknya, jumlah semuanya 25. Kalimat matematikanya adalah 18 ditambah titik-titik sama dengan 25. Untuk menebak isi kotak misteri, kurangkan total 25 dengan 18, hasilnya 7!',
        keyFormula: '18 + □ = 25   →   □ = 25 - 18 = 7',
        visualHint: { kind: 'balance', leftText: '18 + [ ? ]', rightText: '25', highlightUnknown: true },
      },
      {
        title: 'Jangan Terjebak Tanda Tambah!',
        narration:
          'Ingat, 25 adalah jumlah total di kanan tanda sama dengan. Jangan menjumlahkan 18 ditambah 25, nanti bonekanya malah jadi 43!',
        keyFormula: 'Bagian 1 + Bagian 2 = Total  ⇒  Bagian 2 = Total - Bagian 1',
      },
    ],
    formativeCheck: {
      question: 'Bilangan yang tepat untuk melengkapi kalimat matematika ... + 21 = 30 adalah ....',
      options: ['8', '9', '11', '51'],
      correctIndex: 1,
      explanation: '30 - 21 = 9. Cek: 9 + 21 = 30.',
    },
    rangkuman: 'Pada kalimat penjumlahan A + □ = C, bilangan yang belum diketahui dicari dengan C - A.',
    remedial: 'Gambarkan dua kotak kecil yang digabung menjadi satu kotak besar berisi total bilangan.',
    pengayaan: 'Buatlah 5 kemungkinan pasangan rasa mi instan Bu Lisa (ayam bawang + soto = 32)!',
    visual: { kind: 'balance', leftText: '18 + [ ? ]', rightText: '25', highlightUnknown: true },
  },
  {
    iktpId: 'iktp-2.2.1',
    babId: 'bab-2',
    subbabCode: '2.2',
    title: 'Kalimat Matematika Berkaitan dengan Pengurangan Bilangan Cacah',
    apersepsi:
      'Ana memiliki 38 sendok makan di rak. Setelah beberapa sendok digunakan, sisa sendok masih 12. Berapa sendok yang sudah digunakan?',
    pertanyaanPemantik:
      'Apa bedanya cara mencari nilai yang hilang pada 38 - b = 12 dengan x - 5 = 12?',
    tujuanSingkat:
      'Kamu akan mampu menyusun kalimat matematika pengurangan dan menentukan bilangan yang belum diketahui baik sebagai pengurang maupun bilangan awal.',
    prasyarat: 'Memahami operasi pengurangan dan hubungan kebalikannya dengan penjumlahan.',
    konsepInti: [
      'Kalimat pengurangan berbentuk: Jumlah Awal - Jumlah Berkurang = Sisa.',
      'Kasus 1 (Pengurang yang hilang): A - □ = C, maka □ = A - C. Contoh: 38 - b = 12 → b = 38 - 12 = 26.',
      'Kasus 2 (Jumlah Awal yang hilang): □ - B = C, maka □ = C + B. Contoh: ... - 5 = 12 → 12 + 5 = 17.',
      'Selalu cek hasilmu dengan memasukkan kembali angka tersebut ke kalimat aslinya!',
    ],
    contohKonkret: {
      judul: 'Sendok Ana & Menjodohkan Kalimat Pengurangan (Modul Hal. 34 & 35)',
      soal: 'Tentukan nilai b pada kalimat 38 - b = 12 dan nilai kotak pada ... - 5 = 12!',
      langkah: [
        'Pada 38 - b = 12, angka awal (38) adalah yang paling besar, maka b = 38 - 12 = 26.',
        'Pada □ - 5 = 12, angka di paling depan adalah jumlah awal (paling besar), maka □ = 12 + 5 = 17.',
        'Uji kembali: 38 - 26 = 12 (benar) dan 17 - 5 = 12 (benar).',
      ],
      jawaban: 'b = 26; kotak depan = 17',
      sumber: 'Modul hal. 34 Menjodohkan & hal. 35 Isian no. 1–2 serta ASAS hal. 64 (mangga Dela 25 - s = 13).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Mengira semua kalimat pengurangan selalu diselesaikan dengan pengurangan, misalnya menjawab ... - 5 = 12 dengan 12 - 5 = 7 (sehingga 7 - 5 ≠ 12).',
      pelurusan:
        'Lihat siapa yang paling besar! Pada pengurangan, bilangan PALING DEPAN selalu yang paling besar. Jika yang dicari di depan, tambahkan; jika yang dicari di tengah, kurangkan.',
    },
    aktivitasMemahami: 'Bandingkan dua mode pengurangan (a - ? = c dan ? - b = c) pada Simulator Kalimat Matematika.',
    aktivitasMengaplikasi: 'Lengkapi tabel donat (56 - ? = 30, ? - 20 = 30) dan burung dara Dimas (63 - x = 25).',
    aktivitasMerefleksi: 'Tuliskan kalimat cek untuk membuktikan jawabanmu pada soal 25 - s = 13!',
    slides: [
      {
        title: 'Siapa yang Paling Besar di Pengurangan?',
        narration:
          'Dalam kalimat pengurangan, bilangan yang berdiri paling depan adalah jumlah mula-mula, jadi nilainya selalu paling besar! Jika yang ditanya ada di tengah seperti 38 dikurangi b sama dengan 12, kurangkan 38 dengan 12 menjadi 26.',
        keyFormula: '38 - b = 12   →   b = 38 - 12 = 26',
        visualHint: { kind: 'balance', leftText: '38 - [ b ]', rightText: '12', highlightUnknown: true },
      },
      {
        title: 'Jika Bilangan Paling Depan yang Hilang',
        narration:
          'Jika kotak misteri ada di paling depan seperti titik-titik dikurangi 5 sama dengan 12, berarti kita mencari jumlah mula-mula. Jumlahkan saja 12 ditambah 5 sama dengan 17!',
        keyFormula: '□ - 5 = 12   →   □ = 12 + 5 = 17',
      },
    ],
    formativeCheck: {
      question: 'Dela memiliki 25 mangga. Setelah dibagikan ke nenek (dimisalkan s), sisa mangga Dela ada 13. Nilai s adalah ....',
      options: ['11', '12', '13', '38'],
      correctIndex: 1,
      explanation: 'Kalimat matematika: 25 - s = 13, maka s = 25 - 13 = 12.',
    },
    rangkuman: 'Pada pengurangan: A - □ = C diselesaikan dengan A - C, sedangkan □ - B = C diselesaikan dengan C + B.',
    remedial: 'Gunakan angka kecil dahulu: 10 - ? = 6 (? = 4) dan ? - 4 = 6 (? = 10).',
    pengayaan: 'Lengkapi tabel apel busuk pada ASTS hal. 42: jika sisa apel selalu 45 dan busuk 12, 13, 24, berapa total apel awalnya?',
    visual: { kind: 'balance', leftText: '38 - [ b ]', rightText: '12', highlightUnknown: true },
  },
  {
    iktpId: 'iktp-3.1.1',
    babId: 'bab-3',
    subbabCode: '3.1',
    title: 'Pengukuran Panjang dengan Satuan Baku',
    apersepsi:
      'Ketika hendak menjahit seragam sekolah atau mengukur panjang pensil di kotak pensil, alat ukur apa yang paling pas digunakan?',
    pertanyaanPemantik:
      'Mengapa kita tidak mengukur panjang tangan yang melingkar dengan penggaris kayu yang kaku?',
    tujuanSingkat:
      'Kamu akan mampu memilih alat ukur panjang baku yang sesuai dan membaca ukuran benda pada penggaris (cm) dengan benar.',
    prasyarat: 'Mengenal bilangan cacah dan membandingkan benda panjang/pendek.',
    konsepInti: [
      'Penggaris (mistar): mengukur benda pendek dan datar seperti pensil, penghapus, buku, bolpoin (satuan cm/mm).',
      'Meteran pita (meteran kain): mengukur bagian tubuh seperti panjang tangan/lingkar badan atau kain yang lentur.',
      'Meteran gulung (meteran rol/tukang): mengukur benda panjang atau ruangan seperti pagar rumah, meja panjang, lebar gapura.',
      'Stadiometer (mikrotoa): alat khusus mengukur tinggi badan.',
      'Cara membaca penggaris: letakkan salah satu ujung benda tepat di garis angka 0, lalu baca angka yang sejajar dengan ujung lainnya.',
    ],
    contohKonkret: {
      judul: 'Membaca Penggaris Pensil & Penghapus (Modul Hal. 55 & 62)',
      soal: 'Sebuah pensil diletakkan di penggaris mulai dari angka 0 hingga tepat di angka 12 cm. Berapa panjang pensil tersebut?',
      langkah: [
        'Pastikan ujung pangkal pensil sejajar tepat dengan angka 0.',
        'Lihat ujung runcing pensil berada pada garis angka 12.',
        'Maka panjang pensil adalah 12 cm.',
      ],
      jawaban: '12 cm',
      sumber: 'Modul hal. 55 no. 1–2 (pensil 12 cm, meteran pita) & hal. 62 (penghapus 4 cm).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Meletakkan ujung benda di tepi plastik penggaris (sebelum angka 0) atau langsung membaca angka ujung kanan padahal pangkalnya tidak di angka 0.',
      pelurusan:
        'Mulailah tepat dari garis angka 0! Jika pangkal benda ada di angka 2 dan ujungnya di angka 7, panjangnya bukan 7 cm, melainkan 7 - 2 = 5 cm.',
    },
    aktivitasMemahami: 'Pilih benda (klip, penghapus, pensil, spidol) di Lab Penggaris Virtual dan amati posisi ujungnya.',
    aktivitasMengaplikasi: 'Pasangkan benda sehari-hari (lingkar tangan, pensil, pagar rumah, tinggi badan) dengan alat ukur yang tepat.',
    aktivitasMerefleksi: 'Jika sebuah penggaris patah di angka 0, bagaimana cara menggunakannya untuk mengukur penghapus?',
    slides: [
      {
        title: 'Empat Sahabat Alat Ukur Panjang',
        narration:
          'Penggaris untuk benda pendek di meja seperti pensil dan penghapus. Meteran pita yang lentur untuk mengukur panjang tangan atau baju. Meteran gulung untuk pagar dan ruangan. Stadiometer untuk mengukur tinggi badan!',
        keyFormula: 'Satuan Penggaris = sentimeter (cm) & milimeter (mm)',
        visualHint: { kind: 'ruler', lengthCm: 12, itemLabel: 'Pensil 12 cm', itemType: 'pencil' },
      },
      {
        title: 'Aturan Emas Angka Nol',
        narration:
          'Selalu sejajarkan ujung kiri benda tepat di garis angka nol, bukan di ujung plastik penggaris! Lalu baca angka yang lurus dengan ujung kanan benda.',
        keyFormula: 'Panjang = Angka Ujung Kanan - Angka Ujung Kiri',
        visualHint: { kind: 'ruler', lengthCm: 4, itemLabel: 'Penghapus 4 cm', itemType: 'eraser' },
      },
    ],
    formativeCheck: {
      question: 'Ale ingin mengukur panjang tangannya yang melengkung. Alat ukur yang paling tepat digunakan adalah ....',
      options: ['penggaris', 'meteran pita', 'meteran gulung', 'stadiometer'],
      correctIndex: 1,
      explanation: 'Meteran pita bersifat lentur sehingga cocok untuk mengukur panjang tangan, lingkar pinggang, atau baju.',
    },
    rangkuman: 'Pilih alat ukur sesuai bentuk dan panjang benda, serta pastikan ujung pangkal benda tepat di angka 0 saat membaca penggaris.',
    remedial: 'Perhatikan garis angka 0 pada penggaris dan beri tanda panah pada kedua ujung benda.',
    pengayaan: 'Ukurlah 3 benda di dekatmu (misal penghapus, pensil, buku) dan hitung selisih panjangnya!',
    visual: { kind: 'ruler', lengthCm: 12, itemLabel: 'Pensil pada penggaris = 12 cm', itemType: 'pencil' },
  },
  {
    iktpId: 'iktp-3.2.1',
    babId: 'bab-3',
    subbabCode: '3.2',
    title: 'Hubungan Antarsatuan Baku Panjang',
    apersepsi:
      'Lebar gapura Desa Sukamaju 480 cm. Jika ditulis dalam meter dan sentimeter, menjadi berapa meter berapa sentimeter?',
    pertanyaanPemantik:
      'Jarak rumah Doni dan Galih adalah 1 km 2 hm. Mengapa 1 km 2 hm sama dengan 1.200 meter, bukan 12 meter?',
    tujuanSingkat:
      'Kamu akan mampu mengonversi satuan panjang (km, hm, dam, m, dm, cm, mm) dan menyelesaikan soal perbandingan panjang.',
    prasyarat: 'Perkalian dan pembagian dengan 10, 100, dan 1.000.',
    konsepInti: [
      'Urutan tangga satuan panjang dari atas ke bawah: km – hm – dam – m – dm – cm – mm.',
      'Setiap turun 1 tangga dikali 10 (tambah satu nol). Setiap naik 1 tangga dibagi 10 (hilangkan satu nol).',
      'Patokan paling sering dipakai: 1 m = 100 cm; 1 cm = 10 mm; 1 km = 1.000 m; 1 hm = 100 m.',
      'Saat membandingkan atau mengurutkan tinggi/panjang (misal 138 cm dan 1 m 40 cm), SAMAKAN satuannya terlebih dahulu ke cm!',
    ],
    contohKonkret: {
      judul: 'Gapura 480 cm & Jarak 1 km 2 hm (Modul Hal. 55 & 65)',
      soal: 'Ubah 480 cm ke bentuk (... m ... cm) dan ubah 1 km 2 hm menjadi meter!',
      langkah: [
        '480 cm = 400 cm + 80 cm. Karena 100 cm = 1 m, maka 400 cm = 4 m. Jadi 480 cm = 4 m 80 cm.',
        'Untuk 1 km 2 hm → m: 1 km = 1.000 m, dan 2 hm = 2 × 100 m = 200 m.',
        'Jumlahkan: 1.000 m + 200 m = 1.200 m.',
      ],
      jawaban: '4 m 80 cm dan 1.200 m',
      sumber: 'Modul hal. 55 no. 4–5 (480 cm, 832 cm) & ASAS hal. 65 no. 10 (1 km 2 hm).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Langsung menggabungkan angka tanpa mengubah satuan (seperti menulis 1 km 2 hm = 12 m atau 3 m 6 mm = 36 mm!).',
      pelurusan:
        'Satuan yang berbeda tidak boleh langsung ditempel! Ubah masing-masing ke satuan tujuan dulu: 3 m = 3.000 mm, lalu 3.000 + 6 = 3.006 mm.',
    },
    aktivitasMemahami: 'Klik tangga satuan panjang di Lab Konversi untuk melihat angka berubah saat naik/turun tangga.',
    aktivitasMengaplikasi: 'Urutkan tinggi badan Agil (138 cm), Nara (1 m 40 cm), dan Lea (129 cm) dari paling pendek.',
    aktivitasMerefleksi: 'Jelaskan mengapa 1 m 40 cm lebih tinggi daripada 138 cm!',
    slides: [
      {
        title: 'Tangga Satuan Panjang',
        narration:
          'Hafalkan urutan tujuh anak tangga panjang: kilometer, hektometer, dekameter, meter, desimeter, sentimeter, milimeter. Turun satu tangga dikali sepuluh. Dari meter ke sentimeter turun dua tangga, jadi dikali seratus!',
        keyFormula: '1 km = 1.000 m   |   1 m = 100 cm   |   1 cm = 10 mm',
      },
      {
        title: 'Waspada Satuan Campuran!',
        narration:
          'Jangan langsung menempel angka! 1 kilometer sama dengan 1.000 meter, dan 2 hektometer sama dengan 200 meter. Jadi 1 km 2 hm sama dengan 1.200 meter!',
        keyFormula: '1 km 2 hm = 1.000 m + 200 m = 1.200 m',
      },
    ],
    formativeCheck: {
      question: 'Tinggi Agil 138 cm, Nara 1 m 40 cm, dan Lea 129 cm. Urutan dari yang paling pendek adalah ....',
      options: ['Agil - Nara - Lea', 'Lea - Agil - Nara', 'Nara - Agil - Lea', 'Lea - Nara - Agil'],
      correctIndex: 1,
      explanation: 'Nara = 1 m 40 cm = 140 cm. Urutan dari terkecil: 129 cm (Lea), 138 cm (Agil), 140 cm (Nara).',
    },
    rangkuman: 'Samakan satuan dahulu sebelum membandingkan atau menjumlahkan. Ingat 1 m = 100 cm dan 1 km = 1.000 m.',
    remedial: 'Gunakan tabel 7 kolom tangga panjang dan isi angka 0 pada kolom kosong di sebelah kanan.',
    pengayaan: 'Hitung sisa kain batik ibu sepanjang 1.200 cm setelah dipotong 600 cm dalam satuan meter!',
  },
  {
    iktpId: 'iktp-3.3.1',
    babId: 'bab-3',
    subbabCode: '3.3',
    title: 'Pengukuran Berat dengan Satuan Baku',
    apersepsi:
      'Di pasar, pedagang menimbang daging ayam dengan anak timbangan besi, sedangkan toko emas menimbang gelang dengan timbangan digital kecil. Mengapa alat timbangnya berbeda?',
    pertanyaanPemantik:
      'Bagaimana cara membaca timbangan jarum jika angka tertulis dalam kilogram (kg) atau dalam gram (g)?',
    tujuanSingkat:
      'Kamu akan mampu memilih jenis alat timbang yang sesuai dengan benda dan membaca hasil pengukuran berat pada timbangan.',
    prasyarat: 'Mengenal benda ringan dan berat serta membaca angka pada jarum jam/skala.',
    konsepInti: [
      'Timbangan perhiasan / digital kecil (gram): untuk benda sangat ringan seperti emas, gelang (9 g), atau obat.',
      'Timbangan kue / dapur: untuk menimbang bahan kue seperti tepung terigu, telur (500 g), atau apel (2 kg).',
      'Timbangan pasar (timbangan dacin/bebek): menggunakan anak timbangan besi (1 kg, 500 g, 200 g) untuk beras, gula, sayur di pasar.',
      'Timbangan badan: untuk menimbang berat badan manusia (misal 34 kg).',
      'Neraca dua lengan: membandingkan berat dua benda agar seimbang.',
    ],
    contohKonkret: {
      judul: 'Membaca Timbangan Semangka & Gula (Modul Hal. 57 & 61)',
      soal: 'Sebuah semangka ditimbang pada timbangan jarum berskala kg, dan jarum berhenti tepat di angka 3. Lalu ibu menimbang gula dengan anak timbangan 2 kg ditambah gula kemasan 345 g. Berapa beratnya?',
      langkah: [
        'Lihat satuan pada timbangan semangka: kg. Jarum menunjuk angka 3 → berat semangka 3 kg.',
        'Pada timbangan gula: 2 kg + 345 g = 2 kg 345 g.',
      ],
      jawaban: 'Semangka 3 kg; Gula 2 kg 345 g',
      sumber: 'Modul hal. 57 no. 1 (semangka 3 kg), hal. 61 no. 7 (2 kg 345 g), & hal. 64 Menjodohkan.',
    },
    miskonsepsiUmum: {
      salahPaham: 'Tidak melihat tulisan satuan (kg atau gram) di tengah timbangan sehingga mengira jarum di angka 500 adalah 500 kg, atau salah menulis 2 kg + 345 g menjadi 2.345 kg.',
      pelurusan:
        'Selalu periksa satuan yang tertulis pada timbangan! 2 kg + 345 g itu artinya 2 kg 345 g (atau 2.345 gram), BUKAN 2.345 kg!',
    },
    aktivitasMemahami: 'Coba timbang semangka, telur, ayam, tepung, dan emas di Lab Timbangan Virtual.',
    aktivitasMengaplikasi: 'Pasangkan berat gelang 9 g, apel 2 kg, gula aren 4 kg, dan berat badan Alif 34 kg dengan alat timbang yang cocok.',
    aktivitasMerefleksi: 'Alat timbang apa yang pernah kamu lihat dipakai oleh orang tuamu di rumah atau pasar?',
    slides: [
      {
        title: 'Mengenal Macam-Macam Timbangan',
        narration:
          'Setiap benda punya timbangan yang cocok! Gelang emas yang sangat ringan memakai timbangan digital gram. Bahan kue seperti telur dan tepung memakai timbangan dapur. Belanjaan di pasar memakai timbangan bebek dengan anak timbangan besi, dan berat badan kita diukur dengan timbangan badan.',
        keyFormula: 'Perhiasan → Digital (g) | Kue → Dapur | Pasar → Anak Timbangan | Badan → Timbangan Badan',
        visualHint: { kind: 'scale', valueKg: 3, scaleType: 'dial-kg', itemLabel: 'Semangka 3 kg' },
      },
      {
        title: 'Teliti Membaca Satuan!',
        narration:
          'Jika di atas timbangan ada anak timbangan 2 kilogram lalu ditambah sebungkus gula 345 gram, berat seluruhnya adalah 2 kilogram 345 gram, bukan 2.345 kilogram ya!',
        keyFormula: '2 kg + 345 g = 2 kg 345 g = 2.345 g',
        visualHint: { kind: 'scale', valueGram: 500, scaleType: 'dial-gram', itemLabel: 'Telur 500 gram' },
      },
    ],
    formativeCheck: {
      question: 'Alat timbang yang paling sesuai untuk menimbang berat badan siswa kelas 3 (34 kg) adalah ....',
      options: ['timbangan perhiasan', 'timbangan kue', 'timbangan badan', 'neraca obat'],
      correctIndex: 2,
      explanation: 'Timbangan badan dirancang kuat dan datar untuk mengukur berat tubuh manusia dalam kilogram.',
    },
    rangkuman: 'Pilih timbangan sesuai benda yang ditimbang dan selalu baca angka sekaligus satuannya (kg atau g).',
    remedial: 'Latihan membaca jarum timbangan pada kelipatan 1 kg dan 100 gram.',
    pengayaan: 'Hitung jumlah anak timbangan 1 kg yang dibutuhkan untuk menyamai 30 ons anggur!',
    visual: { kind: 'scale', valueKg: 3, scaleType: 'dial-kg', itemLabel: 'Timbangan Jarum: 3 kg' },
  },
  {
    iktpId: 'iktp-3.4.1',
    babId: 'bab-3',
    subbabCode: '3.4',
    title: 'Hubungan Antarsatuan Baku Berat',
    apersepsi:
      'Ibu memiliki persediaan beras 1 kuintal dan telur 20 ons. Jika beras dikemas dalam plastik 5.000 gram, bagaimana cara menghitungnya?',
    pertanyaanPemantik:
      'Berapa gram berat 1 ons dan berapa kilogram berat 1 kuintal serta 1 ton?',
    tujuanSingkat:
      'Kamu akan mampu mengonversi satuan berat (ton, kuintal, kg, hg/ons, dag, g, cg) dan memecahkan soal cerita berat sehari-hari.',
    prasyarat: 'Menguasai perkalian dan pembagian kelipatan 10, 100, dan 1.000.',
    konsepInti: [
      'Patokan utama satuan berat: 1 kg = 1.000 gram (g); 1 kg = 10 ons (hg); 1 ons (hg) = 100 gram (g).',
      'Satuan besar: 1 kuintal = 100 kg; 1 ton = 1.000 kg = 10 kuintal.',
      'Tangga satuan: kg – hg (ons) – dag – g – dg – cg – mg (turun 1 tangga × 10, naik 1 tangga : 10).',
      'Untuk soal cerita (misal membagi beras ke kantong), samakan satuan dulu baru dibagi!',
    ],
    contohKonkret: {
      judul: 'Mengemas Beras 45 kg & Konversi Campuran (Modul Hal. 65)',
      soal: 'Ibu memiliki persediaan beras 45 kg dan akan dikemas ke dalam plastik berukuran 5.000 gram. Berapa plastik yang diperlukan?',
      langkah: [
        'Ubah 5.000 gram menjadi kg: 5.000 : 1.000 = 5 kg (atau ubah 45 kg = 45.000 g).',
        'Bagi seluruh beras dengan ukuran tiap plastik: 45 kg : 5 kg = 9.',
        'Jadi diperlukan 9 kantong plastik.',
      ],
      jawaban: '9 plastik',
      sumber: 'Modul ASAS hal. 65 no. 5 (beras 45 kg : 5.000 g), hal. 62 (beras 1 kuintal & 20 ons), & hal. 55 (gabah 5 ton).',
    },
    miskonsepsiUmum: {
      salahPaham: 'Mengira 1 kuintal = 1.000 kg (tertukar dengan ton), atau lupa bahwa 1 kg = 10 ons sehingga mengira 30 ons = 30 kg.',
      pelurusan:
        'Ingat: Kuintal = 100 kg (2 nol), Ton = 1.000 kg (3 nol). Dan 1 kg = 10 ons, jadi 30 ons = 30 : 10 = 3 kg!',
    },
    aktivitasMemahami: 'Gunakan Tangga Satuan Berat di Lab Virtual untuk menguji konversi 2 kg ke dag, 20 ons ke gram, dan 5 ton ke kuintal.',
    aktivitasMengaplikasi: 'Selesaikan masalah madu 4.200 g dalam botol 600 g (Modul hal. 58) dan konversi buah Paman.',
    aktivitasMerefleksi: 'Tuliskan hubungan antara kg, ons (hg), dan gram dengan kalimatmu sendiri!',
    slides: [
      {
        title: 'Keluarga Besar Satuan Berat',
        narration:
          'Untuk belanja dapur kita sering memakai kilogram, ons, dan gram. Satu kilogram sama dengan sepuluh ons atau seribu gram. Untuk hasil panen besar seperti gabah di lumbung desa, kita memakai kuintal dan ton!',
        keyFormula: '1 ton = 10 kuintal = 1.000 kg  |  1 kg = 10 ons = 1.000 g',
      },
      {
        title: 'Samakan Satuan Sebelum Membagi!',
        narration:
          'Ibu punya 45 kilogram beras dan plastik ukuran 5.000 gram. Karena satuannya beda, ubah dulu 5.000 gram menjadi 5 kilogram. Lalu bagi: 45 dibagi 5 sama dengan 9 plastik!',
        keyFormula: '45 kg : 5.000 g = 45 kg : 5 kg = 9 plastik',
      },
    ],
    formativeCheck: {
      question: 'Ibu membeli beras 30 kg untuk dibagikan sama rata ke dalam 6 kantong plastik. Berat beras tiap kantong adalah ....',
      options: ['500 gram', '5.000 gram', '6.000 gram', '3.000 gram'],
      correctIndex: 1,
      explanation: '30 kg : 6 kantong = 5 kg per kantong. 5 kg = 5 × 1.000 gram = 5.000 gram.',
    },
    rangkuman: '1 ton = 1.000 kg, 1 kuintal = 100 kg, 1 kg = 10 ons = 1.000 g. Selalu samakan satuan sebelum melakukan operasi hitung.',
    remedial: 'Buat kartu saku berisi 4 rumus utama: 1 kg = 1.000 g, 1 kg = 10 ons, 1 ons = 100 g, 1 kuintal = 100 kg.',
    pengayaan: 'Hitung berapa centigram (cg) nilai dari 1 hg 4 g (Modul hal. 59 & 65)!',
  },
];
