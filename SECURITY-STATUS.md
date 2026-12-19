# Laporan keamanan PMII UNPAM

## Hasil lokal

| Pemeriksaan | Hasil |
| --- | --- |
| Branch | `redesign-v2` |
| Tracking ZIP | Sudah dikeluarkan dari indeks dengan `git rm --cached` |
| Berkas lokal | Tetap ada, 4.085.961 byte |
| Hash Git berkas lokal | `74f085112f3c1ba880ec04c6b4bde3e7fd3f426b`, sama dengan sebelum perubahan |
| Pengabaian | `.gitignore` mengabaikan `pmii-unpam.zip` |
| Indeks | Penghapusan ZIP berstatus staged |

## Risiko yang tersisa

ZIP masih ada dalam riwayat Git dan referensi lokal `origin/master`. Nama entri arsip menunjukkan adanya `.env`. Nilai kredensial tidak diperiksa. Status aktif dan riwayat penggunaan belum diketahui.

Rotasi belum dilakukan. Pemilik layanan perlu menilai paparan `DATABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `JWT_SECRET` dan kredensial lain yang mungkin tersimpan saat arsip dibuat. Periksa log akses dan cabut kredensial lama melalui penyedia setelah pergantian terkoordinasi.

## Staging Netlify

Gunakan proyek Supabase UAT dan rahasia terpisah untuk konteks Deploy Preview. Verifikasi akses database dan Storage sebelum mencoba login, unggah atau CRUD. Konfigurasi staging belum diterapkan atau diuji.

Panduan lengkap tersedia di [rotasi kredensial dan staging](documentation/rotasi-kredensial-dan-staging.md). Status pengujian proyek tercatat di [REDESIGN-QA.md](REDESIGN-QA.md).

## Status

Penghapusan tracking lokal berhasil. Penanganan paparan kredensial dan isolasi staging masih terbuka. Tidak ada commit, push, merge, deployment atau perubahan kredensial.
