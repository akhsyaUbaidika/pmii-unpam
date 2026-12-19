# Pemeriksaan PMII UNPAM V2

Branch lokal `redesign-v2`. Perubahan belum di-commit atau dipublikasikan. Audit awal ada di [DESIGN.md](DESIGN.md). Referensi baca-saja berupa [aturan utama](https://github.com/miqdadbadjuber/anti-slop/blob/main/antislop.md) dan [panduan antislop, UI, copywriting, human dan layoutmobile](https://github.com/miqdadbadjuber/anti-slop/tree/main/skills). Skill lokal tidak tersedia. Mode during diterapkan sebagai tinjauan manual selama pengerjaan. Tidak ada instalasi.

## Hasil teknis

| Pemeriksaan | Hasil | Bukti |
| --- | --- | --- |
| npx tsc --noEmit | PASS | Exit 0 |
| npm run lint | PASS | Exit 0. Tidak ada error atau warning. Sebelumnya 1 error dan 8 warning. Konfigurasi ESLint tetap sama. |
| npm run build | PASS | Next.js 16.1.6, 15/15 halaman statis. Percobaan pertama di sandbox gagal membuat junction sharp di Windows. Pengulangan di luar sandbox berhasil. Node v26.14.0 masih memberi peringatan deprekasi DEP0205, terpisah dari ESLint. |
| Konten publik | PASS | GET daftar dan detail, 7 artikel dan 2 dokumentasi. Teks lengkap cocok setelah normalisasi akhir baris dan penguraian entitas HTML. URL lama dan bentuk terenkode bekerja. Semua tautan galeri ada di markup. |
| Admin tanpa sesi | PASS | Form login tampil dengan dua input. /admin kembali ke /admin/login. Login dengan kredensial, unggah, CRUD dan logout sesi aktif tidak diuji. |

## Pembersihan sebelum UAT

Status lokal **PASS**. Status Deploy Preview **TERBLOKIR** sampai paparan kredensial, penghapusan arsip dari revisi yang akan dipublikasikan dan isolasi lingkungan terverifikasi. Lihat [panduan rotasi dan staging](documentation/rotasi-kredensial-dan-staging.md). Tidak ada commit, push, merge, atau deployment.

- app/admin/page.tsx memakai ArticleRow untuk id, title, slug dan createdAt. Tanggal API berupa string JSON. Tidak ada perubahan permintaan atau format tanggal.
- app/admin/artikel/new/page.tsx dan app/admin/dokumentasi/new/page.tsx memakai next/image. Uji render React lokal dengan state contoh, konfigurasi next.config.ts dan pengunggah tiruan memeriksa satu sampul artikel, satu sampul dokumentasi dan dua contoh foto galeri. Semua menghasilkan alt, URL optimasi dan kelas ukuran yang sesuai. Lebar sampul 160 px dengan tinggi otomatis. Galeri 96 × 96 px dengan object-cover. Uji ini tidak melakukan unggahan atau membuktikan tampilan browser setelah login.
- components/TopLoader.tsx dan components/admin/ImageUploader.tsx hanya menanggalkan impor dan parameter catch yang tidak dipakai. Tidak ada perubahan pada API, autentikasi, penanganan gagal unggah, skema, migrasi atau dependensi.

### Blokir sebelum Deploy Preview

1. **Arsip keluar dari indeks lokal, tetapi masih ada di riwayat.** Nama entri ZIP menunjukkan adanya .env. Nilai di dalamnya tidak diperiksa. Arsip masih ada di HEAD dan referensi lokal origin/master. Belum diketahui apakah kredensial di dalamnya aktif.

   git rm --cached -- pmii-unpam.zip hanya mengubah indeks. git ls-files tidak lagi mencantumkan ZIP dan git check-ignore mengonfirmasi aturan /pmii-unpam.zip. File lokal tetap 4.085.961 byte dengan hash Git yang sama. Hanya penghapusan ZIP yang staged. Perubahan .gitignore masih di working tree. Sertakan aturan tersebut bersama penghapusan saat perubahan kelak disetujui. Jangan mengunggah direktori kerja sebagai arsip karena ZIP lokal masih ada.

2. **Isolasi preview belum terverifikasi.** Pengaturan Netlify tidak dibuka. Pastikan konteks deploy-preview memakai basis data pengujian terpisah, JWT_SECRET tersendiri dan proyek Supabase uji dengan SUPABASE_URL serta SUPABASE_SERVICE_ROLE_KEY khusus. Periksa DATABASE_URL dan akses Functions. Hindari pewarisan nilai produksi dari semua konteks. Jangan berikan rahasia ke build yang tidak tepercaya. Lihat [konteks Netlify](https://docs.netlify.com/build/environment-variables/get-started/) dan [variabel Functions](https://docs.netlify.com/build/functions/environment-variables/).

   Halaman dinamis membaca database saat diminta. Login mengakses data admin, POST artikel dan dokumentasi dapat menulis, serta upload memakai bucket uploads. Hak baca saja pada database tidak membatasi Storage. Jangan menguji penulisan sampai kedua layanan terisolasi. Variabel Supabase juga dipakai saat modul upload diinisialisasi, sehingga build dan runtime perlu diuji dengan konfigurasi preview yang sesuai.

### Kompatibilitas dan risiko pengujian

- Tidak ditemukan localhost atau 127.0.0.1 pada kode aplikasi yang diperiksa. Permintaan admin memakai jalur relatif. lib/publication.ts dan app/layout.tsx mengarahkan canonical atau Open Graph ke pmiiunpam.com. URL tersebut untuk metadata. Foto pilihan dan lambang tetap mengambil aset publik Supabase produksi. lib/data.ts memuat contoh picsum.photos yang tidak digunakan untuk daftar publik.
- next.config.ts hanya mengizinkan satu host Supabase. Jika proyek uji berbeda, tambahkan host HTTPS uji yang tepat sebelum menguji foto staging. Konfigurasi saat ini belum diubah. Periksa gambar artikel, dokumentasi dan pratinjau admin dari host tersebut.
- lib/content.ts hanya memakai findMany dan findUnique pada server. Detail memakai cache React per permintaan dan decodeURIComponent untuk slug. Pertahankan pengujian koma, ampersand, dan persen. Daftar tanpa paginasi dan konkurensi Functions menambah beban koneksi. Periksa kapasitas pool database uji. Tidak ada pemisahan otomatis antara data preview dan produksi di modul ini.
- [Netlify mendukung App Router melalui OpenNext](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/). Tidak ada netlify.toml atau versi Node yang dipatok di proyek. Verifikasi runtime build dan Functions, postinstall prisma generate, binary Prisma native/rhel-openssl-3.0.x dan sharp pada Linux. Rute upload mengimpor sharp dari dependensi opsional Next.js. Build lokal tidak menguji paket Functions Netlify.
- Rute menerima gambar hingga 5 MiB. [Batas Functions Netlify](https://docs.netlify.com/build/functions/configuration/) untuk data biner buffered efektif sekitar 4,5 MB. Uji berkas kecil dan mendekati batas di staging. Berkas besar bisa ditolak sebelum mencapai validasi aplikasi.
- Saat menyiapkan perubahan untuk ditinjau, sertakan lib/content.ts, lib/publication.ts serta berkas redesign baru lain yang masih untracked. Pastikan arsip tidak ikut dipublikasikan.

## Pemeriksaan browser pada tahap redesign

Chrome headless lokal, profil terpisah. Setiap sel PASS berarti satu h1 di main, selisih lebar dokumen dan area tampilan 0 px, tanpa kontrol publik terlihat di bawah 44 × 44 px atau gambar yang selesai dimuat dengan lebar alami nol. Pemeriksaan visual dilakukan pada sampel tangkapan layar, termasuk menu, foto dan peta.

| Rute | 375 | 768 | 1024 | 1440 |
| --- | --- | --- | --- | --- |
| / | PASS | PASS | PASS | PASS |
| /artikel | PASS | PASS | PASS | PASS |
| /artikel/[slug] artikel 14 | PASS | PASS | PASS | PASS |
| /dokumentasi | PASS | PASS | PASS | PASS |
| /dokumentasi/[slug] album 10 | PASS | PASS | PASS | PASS |
| /profil/sejarah | PASS | PASS | PASS | PASS |
| /profil/struktur | PASS | PASS | PASS | PASS |
| /pengajuan-sk | PASS | PASS | PASS | PASS |
| /kontak | PASS | PASS | PASS | PASS |

Uji alur langsung meliputi daftar ke artikel bertanda koma, album ke detail dan kembali, menu seluler, submenu Profil, Escape, pemulihan fokus dialog, dan perubahan foto dua arah. Chrome memuat 8 foto galeri album 11 dan 7 foto album 10. Pengujian tambahan mencatat 190 aktivasi tautan pada sembilan tampilan termasuk pengulangan navigasi. Navigasi dicegat pada uji tambahan ini untuk memeriksa tujuan tanpa membuka aplikasi email atau mengikuti setiap tautan eksternal. Keempat belas tombol pengurus membuka nama yang cocok dan tombol tutup bekerja. Slug tak dikenal menampilkan halaman tidak ditemukan.

## Delivery Gate untuk antarmuka publik

| Area | Status | Bukti |
| --- | --- | --- |
| Orisinalitas | PASS | Foto pelantikan satu angkatan dan nama kampus bercetak miring mendominasi halaman depan. |
| Konsistensi | PASS | Semua halaman memakai SiteFrame, token warna dan pola navigasi yang sama. |
| Tipografi | PASS | Judul serif dan teks baca 18–21 px. Judul kapital panjang diperiksa di ponsel. |
| Responsivitas | PASS | 36 kombinasi pada tabel. |
| Aksesibilitas yang diuji | PASS | Navigasi keyboard, fokus, kontras token dan dimensi kontrol. Belum ada audit pembaca layar atau sertifikasi WCAG. |
| Interaksi | PASS | Tombol profil, foto, dialog, tautan artikel dan dokumentasi diuji. |
| Isi | PASS | Teks sumber cocok. Tidak ada data pengurus atau mekanisme SK tambahan. |
| Pemuatan media | PASS | Hero berprioritas tinggi. Ruang foto dicadangkan. Tidak ada pengukuran Core Web Vitals. |
| Fungsi lama dalam cakupan | PASS | GET publik dan batas admin tanpa sesi terverifikasi. Tidak ada perubahan API, Prisma schema, autentikasi atau admin CRUD. |

### 1. Hard Gate

- R-02 PASS. Teks antarmuka baru memakai tanda baca biasa. Tulisan penulis tetap asli.
- R-03 PASS. Semua pemeriksaan lebar selesai tanpa luapan.
- R-17 PASS. Tidak ada angka statistik promosi.
- R-18 PASS. Tidak ada testimoni.
- R-23 PASS. Lambang, foto dan potret berasal dari aset publik proyek.
- R-24 PASS. Semua tujuan navbar tercantum pada hasil build dan diuji di Chrome.
- R-25 PASS. Perhitungan luminans relatif memberi tinta di kertas 15,08:1, biru di kertas 8,22:1, teks sekunder di kertas 6,76:1 dan emas di tinta 10,76:1. Teks di atas foto memakai lapisan gelap. Kontras setiap piksel foto tidak dipindai.
- R-26 PASS. Tombol membuka menu, mengganti foto atau mengendalikan dialog. Tautan SK menuju halaman status asli.
- R-27 PASS. Daftar menyediakan pesan kosong. Suspense, loading.tsx dan error.tsx menangani proses pemuatan dan kegagalan. Kondisi kosong dan gangguan basis data diperiksa melalui kode tanpa memaksa perubahan data.
- R-28 PASS. Tidak ada FAQ pengisi halaman.
- R-32 PASS. Tab, Enter dan Escape diuji pada menu dan dialog. Fokus kembali ke pemicu.
- R-33 PASS. Implementasi berada dalam komponen TSX dan CSS proyek. Tidak ada skrip eksternal yang mengubah tampilan saat dijalankan.
- R-34 PASS. Satu tema terang mengikuti identitas. Tidak ada sakelar tema.
- R-35 PASS untuk kontrol publik yang tersedia. Build selesai, catatan aktivasi dan alur langsung ada di atas. Aplikasi luar dan tombol coba lagi saat layanan gagal tidak diuji end-to-end.
- R-36 PASS. Tidak ada janji keamanan, kinerja atau kepatuhan tanpa bukti.
- R-37 PASS. DESIGN.md mendahului implementasi.
- R-38 PASS. Nomor WhatsApp contoh dihapus dari tampilan publik. Layanan SK tetap berstatus pengembangan.
- R-39 PASS. Tombol asli dan tautan dengan nama, kursor dan fokus terlihat. Gambar sampul bisa dibuka utuh.
- R-40 PASS. Chrome membaca fetchPriority high untuk foto awal dan auto untuk dua berikutnya. Foto dan iframe mempunyai dimensi. Font memakai sistem lokal.

### 2. Purpose Gate

- R-01 PASS. Transisi warna hanya menggelapkan foto agar teks terbaca.
- R-04 PASS. Kamera menandai tautan foto. Tidak ada emoji dekoratif.
- R-06 PASS. Serif menghubungkan judul dan artikel. Huruf kapital kecil terbatas pada nama organisasi dan materi asli.
- R-07 PASS. Latar baca polos tanpa pola kisi.
- R-08 PASS. Panah menunjukkan perpindahan ke arsip, detail atau halaman sebelumnya.
- R-09 PASS. Kategori berupa teks tanpa kapsul.
- R-10 PASS. Navigasi dan daftar memakai latar legap.
- R-12 PASS. Pemisah tulisan memakai garis. Bayangan kecil pada keterangan foto membantu keterbacaan.
- R-13 PASS. Tidak ada pendar dekoratif.
- R-14 PASS. Berita utama lebih besar. Keseragaman khusus potret membantu mencari pengurus.
- R-19 PASS. Foto berganti hanya atas perintah pengguna. Reduced motion meniadakan transisi.
- R-22 PASS. Semua visual editorial berasal dari situs dan galeri yang ada.

### 3. Liveliness

- Arah PASS. Nama komisariat, foto bersama dan kebutuhan membaca menjadi dasar komposisi.
- Skala PASS. ENERGY 2, RHYTHM 3, MOTION 1 tertulis di DESIGN.md.
- Penerapan PASS. Foto lebar, kolom berita dan naskah tunggal berganti sesuai fungsi.
- Fokus PASS. Judul utama dan foto memimpin beranda. Detail memprioritaskan judul dan naskah.
- Jarak PASS. Batas konten 1240 px dan kolom baca 66ch membedakan area arsip dan bacaan.
- Aksen PASS. Kuning dipakai pada nama kampus, tindakan utama dan garis rubrik.
- Motif PASS. Garis rubrik dan judul serif diulang dari beranda ke halaman dalam.

### 4. Craftsmanship dan konsistensi

- C-1 PASS. Warna dan hierarki ditelusuri ke identitas serta kebutuhan baca.
- C-2 PASS. Aktivasi menu, tautan, carousel dan pengurus tercatat di uji browser.
- C-3 PASS. Setiap rubrik merujuk ke tulisan, kegiatan atau layanan komisariat.
- C-4 PASS pada lebar dan interaksi yang diuji. Dialog memakai elemen native.
- C-5 PASS. Tidak ada bukti sosial rekaan.
- R-05 PASS. Susunan beranda berbeda dari arsip dan halaman detail.
- R-11 PASS. Sudut tombol 4 px. Kontrol foto berbentuk lingkaran untuk membedakan fungsinya.
- R-15 PASS. Tindakan menyebut tujuan seperti Baca artikel dan Hubungi sekretariat.
- R-16 PASS. Teks menjelaskan kegiatan dan layanan konkret.
- R-20 PASS. Foto rayon, nama kampus, susunan pengurus dan semboyan berasal dari PMII.
- R-21 PASS. Bidang biru terbatas pada foto, tombol dan kaki halaman. Bacaan tetap terang.
- R-29 PASS. Tinta, biru, kertas dan aksen emas menjadi dasar semua komponen.
- R-30 PASS. Desain menggunakan susunan terbitan kampus dan bahan lokal.
- R-31 PASS. Alasan tipografi, warna, jarak dan interaksi terdokumentasi di DESIGN.md.

## Berkas dan risiko

- app/layout.tsx, app/publication.css, components/SiteFrame.tsx dan components/AdminFrame.tsx memisahkan kerangka publik dari tampilan lama admin.
- app/page.tsx, components/DocumentationCarousel.tsx dan components/Editorial.tsx menyusun halaman muka, foto dan pratinjau.
- app/artikel, app/dokumentasi, app/profil, app/kontak dan app/pengajuan-sk memuat halaman publik. app/error.tsx, app/not-found.tsx dan components/ContentError.tsx menangani kegagalan.
- lib/publication.ts memusatkan metadata dan referensi aset. lib/content.ts dari perbaikan lokal sebelumnya tetap dibutuhkan dan harus disertakan saat meninjau perubahan.
- Alamat foto pilihan di beranda mengikuti arsip saat ini. Jika aset dipindahkan, perbarui referensi di DocumentationCarousel. Peta memerlukan akses Google Maps.
- Hasil browser di atas berasal dari tahap redesign. Pembersihan berikutnya memverifikasi TypeScript, lint, build dan markup admin secara lokal. Netlify, login dengan sesi aktif, CRUD dan unggahan nyata belum diuji.
