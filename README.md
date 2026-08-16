# Pengumuman Open Recruitment MPK-OSIS SMA Negeri 10 Depok 2026

Versi 2: desain portal sekolah + pengecekan hasil + halaman pembuat database.

## Upload ke GitHub

Upload:
- index.html
- style.css
- app.js
- data.json
- admin.html
- admin.css
- admin.js

Lalu aktifkan GitHub Pages dari Settings → Pages → Deploy from branch.

## Mengisi database

Buka `admin.html` di komputer panitia (boleh dengan membuka file tersebut langsung di browser).

1. Masukkan nama.
2. Masukkan tanggal lahir.
3. Pilih pendaftaran: **OSIS** atau **MPK**.
4. Pilih status:
   - blue = Lolos
   - yellow = Lolos Bersyarat
   - red = Tidak Lolos
5. Isi judul dan keterangan.
6. Klik Tambah Peserta.
7. Klik Download data.json.
8. Ganti `data.json` di repository GitHub dengan file tersebut.

Admin menyimpan data sementara di localStorage browser. Nama + tanggal lahir tidak ditulis ke `data.json`; yang disimpan untuk pencarian adalah SHA-256 dari gabungan nama dan tanggal lahir.

## Catatan keamanan

`admin.html` bukan panel admin server. Karena GitHub Pages bersifat statis, jangan menaruh password atau data rahasia di JavaScript. Gunakan halaman admin hanya sebagai alat pembuat `data.json` di perangkat panitia.

Untuk sistem yang benar-benar membutuhkan login admin, database server, audit log, dan perlindungan data pribadi, gunakan backend/database terautentikasi.


## Foto yang perlu di-upload ke GitHub

Masukkan foto ke folder `assets` dengan nama:
- `sekolah.jpg` — foto/logo sekolah di kiri atas
- `mpos.jpg` — foto MPK-OSIS di kiri atas dan bagian isi website
- `galeri-1.jpg` sampai `galeri-6.jpg` — galeri di bagian bawah

Tahun pada pengecekan peserta sekarang tersedia dari **2000 sampai 2026**. Pilihan peserta di admin adalah **OSIS atau MPK**.
