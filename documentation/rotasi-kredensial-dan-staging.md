# PMII UNPAM | Rotasi kredensial dan staging Netlify

**Status saat ini** · ZIP sudah keluar dari indeks lokal di branch `redesign-v2`. Rotasi, konfigurasi layanan, publikasi perubahan Git dan deploy belum dilakukan. Panduan ini untuk pemilik layanan saat tindakan terkait disetujui. Jangan menunggu jadwal UAT untuk menangani dugaan paparan.

## 1. Batasi paparan

Nama entri arsip `pmii-unpam.zip` menunjukkan adanya `.env`. Arsip masih ada di HEAD dan referensi lokal `origin/master`. Belum ada bukti bahwa isinya masih aktif atau pernah disalahgunakan. Perlakukan kredensial yang mungkin tersimpan saat arsip dibuat sebagai berpotensi terekspos sampai pemiliknya membuktikan sebaliknya.

1. **Pemilik repositori** memeriksa siapa yang memiliki akses ke repo, fork, artefak CI dan salinan deploy lama. Batasi akses yang tidak diperlukan. Jangan mengekstrak ZIP untuk menyalin konfigurasi. Jangan masukkan file lokal itu ke folder publik, lampiran atau unggahan manual Netlify.
2. **Pemilik Supabase dan Netlify** meninjau aktivitas sejak arsip pertama kali dibagikan. Cari akses database yang tidak dikenal, perubahan hak akses, akun admin baru, unggahan atau penghapusan objek dan perubahan pengaturan deploy. Catat waktu, layanan dan identitas pelaksana. Hindari menyimpan payload, token dan string koneksi dalam laporan.
3. **Jika ada indikasi penyalahgunaan**, segera batasi akses ke layanan terdampak, cabut akses yang terpapar dan tangani sebagai insiden. Pertahankan bukti audit di tempat terbatas. Untuk rotasi terencana, inventarisasi konsumen terlebih dahulu agar pergantian bisa dilakukan dalam satu jendela pemeliharaan.

Pemeriksaan lokal berikut tidak menampilkan isi berkas.

```powershell
git branch --show-current
git ls-files -- pmii-unpam.zip
git diff --cached --name-status
git check-ignore -v -- pmii-unpam.zip .env
Test-Path -LiteralPath .\pmii-unpam.zip
```

Saat ini hasil yang diharapkan berturut-turut adalah `redesign-v2`, daftar kosong, `D pmii-unpam.zip`, dua aturan pengabaian dan `True`. Huruf D berlaku untuk indeks Git. Simpan salinan lokal dengan akses terbatas dan hindari pergantian branch di direktori ini selama penghapusan masih staged. Setelah persetujuan terpisah, pastikan revisi yang akan dibagikan menyertakan aturan pengabaian dan tidak lagi berisi ZIP. Periksa juga berkas baru redesign yang belum terlacak.

Penghapusan pada revisi baru tidak menghapus salinan lama. Dahulukan pencabutan atau rotasi. Jika ada data yang tidak bisa dicabut, pemilik repo perlu menilai pembersihan riwayat bersama pengelola fork dan clone. Jangan menulis ulang riwayat secara sepihak. [Panduan GitHub tentang data sensitif](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

## 2. Rotasi produksi oleh pemilik layanan

Gunakan pengelola rahasia dan panel resmi penyedia. Jangan menyalin nilai ke tiket, terminal, tangkapan layar, Git, log build atau variabel `NEXT_PUBLIC_*`. Catat hanya nama, versi atau ID nonrahasia, pemilik, waktu pergantian dan status pencabutan. Petakan semua konsumen termasuk aplikasi lain, CI, perangkat pengembang yang berwenang dan deployment lama.

| Prioritas | Kredensial | Tindakan dan kriteria selesai |
| --- | --- | --- |
| Kritis | `SUPABASE_SERVICE_ROLE_KEY` | Identifikasi jenis kunci lewat metadata panel Supabase. Untuk secret key modern, buat pengganti khusus server, pindahkan konsumen, uji layanan dan cabut kunci lama. Untuk legacy service_role, ikuti prosedur migrasi di bawah. Pastikan kunci lama tidak dapat dipakai. |
| Kritis | `DATABASE_URL` | Identifikasi role PostgreSQL yang sebenarnya dipakai Prisma. Ganti kredensial role itu atau gunakan role aplikasi pengganti berhak minimum. Perbarui koneksi pooler dan koneksi langsung yang memakai kredensial sama. Verifikasi koneksi baru dengan pembacaan terbatas. Cabut akses lama dan tinjau sesi lama yang masih terbuka bersama DBA. |
| Kritis | `JWT_SECRET` | Buat rahasia acak unik untuk aplikasi lewat pengelola rahasia. Ganti serentak pada penandatangan di app/api/login dan pemeriksa di lib/auth. Jadwalkan login ulang admin. Token lama harus ditolak oleh seluruh instance. |
| Sesuai inventaris | Kredensial lain | Tinjau inventaris rahasia pada masa arsip dibuat, termasuk akun admin dan token integrasi bila ada. Rotasi bila paparan tidak bisa dikesampingkan. Jangan menyimpulkan semua rahasia aman hanya dari daftar nama di kode saat ini. |

**Kunci Supabase dan JWT aplikasi terpisah.** Nama variabel aplikasi tidak membuktikan jenis kunci Supabase. Untuk legacy service_role, identifikasi pengguna legacy anon dan service_role di seluruh proyek, migrasikan konsumen yang kompatibel dan nonaktifkan kunci lama sesuai [panduan migrasi Supabase](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys). Jangan memutar kunci penandatanganan seluruh proyek tanpa menilai dampak ke aplikasi lain. Kunci server memiliki hak tinggi dan dapat melewati RLS. [Jenis kunci Supabase](https://supabase.com/docs/guides/getting-started/api-keys).

**Pergantian layanan.** Siapkan pengganti secara aman, perbarui konsumen resmi sesuai konteks dan jadwalkan rilis terkendali setelah persetujuan. Bila penggantian langsung membatalkan akses lama, koordinasikan penghentian singkat. Perubahan variabel Netlify baru berlaku pada deploy baru. Batasi atau nonaktifkan deploy lama yang tetap dapat menerima token terdahulu. Validasi status pencabutan di penyedia, kesehatan koneksi baru dan penolakan token lama tanpa menyalin kredensial lama dari ZIP. Bila gagal, pulihkan versi kode yang aman dengan kredensial baru. Jangan mengaktifkan kembali rahasia terpapar atau mengembalikan deploy beserta konfigurasi lamanya. [Variabel Netlify Functions](https://docs.netlify.com/build/functions/environment-variables/).

## 3. Siapkan staging yang terisolasi

### Supabase

1. Sediakan proyek Supabase khusus UAT dengan database, role, Storage dan kunci server sendiri. Minta DBA memverifikasi kesesuaian struktur Admin, Article, Documentation dan DocumentationImage dengan skema proyek. Jangan gunakan data pribadi, akun admin, hash kata sandi atau salinan database produksi. Gunakan akun dan konten uji yang disetujui.
2. Siapkan bucket `uploads` khusus proyek uji. Rute saat ini memakai getPublicUrl sehingga hanya aset yang boleh dibaca publik yang masuk ke sana. Pastikan pengguna anonim tidak bisa menulis. Pembatasan akses situs Netlify tidak melindungi URL publik Storage.
3. Pilih koneksi TLS dari panel Connect proyek uji. Untuk Functions pertimbangkan Supavisor transaction mode dan verifikasi kompatibilitas pooling serta prepared statements dengan Prisma 5. Batasi koneksi berdasarkan kapasitas proyek uji. [Pilihan koneksi Supabase](https://supabase.com/docs/guides/database/connecting-to-postgres).

### Netlify

1. Buka **Project configuration → Environment variables**. Tinjau juga variabel bersama di tingkat tim, override per branch dan kebijakan build dari fork. Jangan mengimpor `.env` produksi. Pastikan kode yang belum dipercaya tidak mendapat akses ke rahasia. [Konteks dan prioritas variabel](https://docs.netlify.com/build/environment-variables/get-started/).
2. Gunakan **Deploy Previews** untuk preview PR. Jika tim menggunakan branch deploy, atur konteks **Branch deploys** atau branch spesifik secara terpisah. Jika memakai situs Netlify UAT tersendiri, deploy utama situs itu memakai konteks **Production milik situs UAT** dan tetap harus berisi nilai staging. Hindari nilai produksi yang diwariskan melalui All deploy contexts.
3. Tetapkan nilai sesuai tabel. Pastikan scope Functions tersedia untuk runtime. Berikan scope Builds hanya jika proses build tepercaya memerlukannya. Modul upload menginisialisasi Supabase saat diimpor sehingga pengumpulan data halaman saat build perlu diuji dengan konfigurasi uji. Bila paket tidak mendukung pembatasan scope, gunakan situs UAT terpisah yang hanya memegang rahasia uji.

| Nama | Nilai yang harus dipilih untuk staging | Pemeriksaan tanpa menampilkan nilainya |
| --- | --- | --- |
| `DATABASE_URL` | Koneksi role aplikasi proyek PostgreSQL UAT | DBA mengonfirmasi proyek dan role tujuan. Verifikasi melalui penanda data sintetis yang hanya ada di staging. |
| `SUPABASE_URL` | URL proyek Supabase UAT | Cocokkan identitas proyek dengan database dan bucket uji. URL merupakan konfigurasi tujuan, bukan pengganti kunci. |
| `SUPABASE_SERVICE_ROLE_KEY` | Kunci server khusus proyek UAT | Konfirmasi ID kunci di inventaris UAT. Jangan gunakan kunci produksi walau database hanya baca. |
| `JWT_SECRET` | Rahasia baru khusus UAT | Gunakan entri pengelola rahasia yang berbeda dari produksi. Jangan menyalin token antarlayanan. |

4. Batasi akses preview untuk penguji yang ditunjuk, sesuai [opsi proteksi Netlify](https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/). Jika paket tidak mendukung proteksi khusus preview, gunakan situs staging terpisah dengan proteksi seluruh situs atau kontrol akses setara. Pastikan repo dan build yang belum ditinjau tidak bisa menjalankan kode dengan rahasia produksi.
5. Verifikasi build dari root proyek dengan `npm run build`, keluaran Next.js `.next` dan [adapter Next.js Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/). Jangan gunakan ekspor statis untuk rute dinamis dan API. Periksa pembuatan Prisma Client, binary Linux, versi Node build dan Functions, serta dukungan sharp. Jangan menjalankan migrasi atau seed produksi sebagai bagian dari build.

### Ketergantungan khusus aplikasi

- `lib/content.ts` membaca database sesuai DATABASE_URL. Tidak ada pemisahan staging otomatis. Rute POST dan Storage memiliki akses tulis terpisah.
- `next.config.ts` hanya mengizinkan host Supabase saat ini. Sebelum UAT gambar, tinjau dan tambahkan hanya host HTTPS proyek uji yang tepat melalui perubahan kode terpisah. Hindari wildcard seluruh domain Supabase.
- `lib/publication.ts`, `app/layout.tsx` dan foto pilihan beranda masih merujuk ke domain produksi atau aset publiknya. Canonical produksi tidak menentukan koneksi database. Jika UAT harus bebas dari permintaan ke produksi, siapkan aset uji dan pemilihan sumber per lingkungan dahulu.
- Rute upload menerima hingga 5 MiB. [Batas Netlify Functions](https://docs.netlify.com/build/functions/configuration/) untuk permintaan biner buffered efektif sekitar 4,5 MB. Uji batas ini hanya di proyek uji setelah isolasi dipastikan.

## 4. Kriteria persetujuan

**Sebelum mengizinkan preview**

- [ ] Pemilik layanan mencatat status pencabutan kredensial lama dan meninjau akses yang mencurigakan.
- [ ] Revisi yang akan dibangun tidak mencantumkan ZIP atau berkas environment. Aturan pengabaian dan berkas redesign yang dibutuhkan ikut dalam revisi.
- [ ] Peninjau kedua mengonfirmasi identitas proyek uji, cakupan variabel, kunci yang berbeda, pembatasan akses dan kebijakan untuk build tidak tepercaya.
- [ ] Tidak ada kredensial produksi pada konteks preview. Build dan deployment memperoleh persetujuan terpisah.

**Setelah preview diizinkan, sebelum pengujian tulis**

- [ ] Buka halaman dan GET daftar artikel serta dokumentasi. Pastikan konten penanda UAT muncul. Cocokkan aktivitas baca dengan proyek uji. Jangan mengandalkan kemiripan tampilan untuk menentukan tujuan koneksi.
- [ ] Pastikan pengunjung tanpa sesi diarahkan dari /admin ke /admin/login. Pastikan proyek Storage dan kunci di inventaris cocok dengan UAT. Jika identitas tujuan belum jelas, hentikan pengujian.
- [ ] Setelah isolasi terbukti, gunakan akun uji saja untuk login, unggah gambar nonrahasia, cek pratinjau dan buat konten uji. Verifikasi hasilnya hanya di Storage serta database UAT. Catat status HTTP, waktu dan hasil tanpa token atau isi formulir.
- [ ] Jika ada tanda akses produksi, hentikan tes, batasi preview, beri tahu pemilik layanan dan tinjau audit log. Jangan mencoba menghapus atau memperbaiki data produksi dari preview.
