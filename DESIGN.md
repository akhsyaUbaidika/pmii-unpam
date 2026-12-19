# PMII UNPAM · Edisi web kedua

## Pembacaan desain

Mahasiswa yang baru mengenal komisariat perlu melihat siapa yang bergerak di Pamulang. Kader dan pembaca yang kembali perlu segera menemukan tulisan, dokumentasi dan pengurus. Halaman depan meminjam susunan halaman muka terbitan kampus. Foto pengurus rayon mendampingi nama komisariat, disusul satu berita utama, daftar tulisan dan arsip kegiatan. Gunakan bahasa Indonesia langsung dan pertahankan suara penulis.

ENERGY 2/3 untuk warna identitas yang tegas dan foto bersama. RHYTHM 3/3 untuk peralihan dari foto lebar ke kolom redaksi, arsip foto dan halaman baca tunggal. MOTION 1/3 untuk umpan balik saat interaksi. Hindari putar otomatis.

## Identitas dan bahan

Lambang dari halaman sejarah, foto pelantikan dari dokumentasi dan sampul penulis berasal dari Storage publik proyek. Pertahankan proporsi asli lambang. Bidang tinta biru di atas foto utama menjaga kontras tulisan. Garis pendek kuning di awal rubrik mengulang warna mahkota lambang tanpa membuat simbol organisasi baru. Hindari ornamen yang menyerupai cap resmi. Keterangan foto harus mengarah ke sumber yang sesuai.

| Token | Warna | Fungsi |
| --- | --- | --- |
| ink | #0a2147 | judul, dasar foto dan kaki halaman |
| blue | #1045a6 | tautan, navigasi aktif dan tindakan |
| gold | #ffcf33 | garis rubrik dan tindakan utama di atas tinta |
| paper | #faf9f5 | bidang baca hangat |
| muted | #495971 | keterangan di atas kertas |
| line | #ced4dc | garis pemisah noninteraktif |

Gunakan Georgia, Times New Roman dan serif sistem untuk judul dan naskah. Nama kampus bercetak miring membedakan tempat dari nama organisasi. Judul muka 40–76 px, judul halaman 36–68 px, rubrik 32–46 px, judul tulisan 21–36 px. Isi 18–21 px dengan tinggi baris 1,75 dan lebar sekitar 66 karakter. Arial, Helvetica dan sans-serif sistem untuk navigasi 15–16 px, metadata 14 px dan tombol 15–16 px. Font lokal menjaga waktu muat dan kestabilan baris.

## Tata letak dan interaksi

Skala 4, 8, 12, 16, 24, 32, 48, 64 dan 96 px. Batas isi 1240 px, tepi minimal 20 px. Garis tipis memisahkan tulisan. Foto mengisi bidang tetap di daftar, gambar lengkap tersedia di detail. Sudut tombol 4 px. Satu jangkar untuk tiap pratinjau. Jaga judul panjang tetap utuh. Sisakan ruang gambar sejak awal. Sajikan pilihan foto dengan kendali manual, panah untuk perpindahan dan tautan teks untuk arsip.

Pada 375 px urutkan teks dan foto secara vertikal, lalu berita utama dan baris ringkas. Pada 768 px gunakan dua kolom bila cukup, menu ringkas dan galeri dua kolom. Pada 1024 dan 1440 px gunakan navigasi penuh, komposisi lebar dan kolom baca yang tetap sempit. Potret pengurus beralih dari dua ke empat kolom. Uji pembesaran, pemenggalan URL dan judul kapital.

Target WCAG 2.2 AA. Teks biasa minimal 4,5:1, elemen interaktif 3:1. Sasaran sentuh minimal 44 px. Tautan lewati navigasi, fokus dua warna, tombol dengan nama, Escape untuk menu dan dialog, informasi status dalam teks. Gunakan perubahan warna singkat saat hover atau fokus dan matikan transisi dengan prefers-reduced-motion.

## Audit awal

- App Router dan Tailwind 4 melalui globals.css. Layout awal memberi navbar tetap, jarak ganda, footer dan TopLoader juga pada admin. Pisahkan gaya publik agar admin tetap sama.
- /, /artikel, /artikel/[slug], /dokumentasi dan /dokumentasi/[slug] memakai Server Components dan lib/content.ts. Pertahankan urutan Prisma, cache per permintaan, decoding slug, metadata dan domain next/image. Risiko utama berupa judul panjang, gambar vertikal dan tautan bertanda baca.
- /profil/sejarah memuat riwayat singkat. /profil/struktur memakai dialog klien dan 14 entri termasuk dua foto bawaan. Pertahankan urutan, nama dan jabatan.
- /pengajuan-sk hanya memuat status pengembangan sesuai documentation/activity-pengajuan-sk.txt. /kontak memakai alamat, email dan peta. Nomor contoh dan tautan kosong tidak layak tampil.
- /admin, /admin/login, /admin/artikel/new dan /admin/dokumentasi/new memakai pemeriksaan token klien dan API terproteksi. Pertahankan admin, API login, upload, articles dan documentations berikut rute detail, skema, konfigurasi lingkungan dan penyimpanan.
- Gunakan panduan publik [Anti-Slop](https://github.com/miqdadbadjuber/anti-slop) sebagai pemeriksaan selama desain. Skill lokal tidak tersedia.
