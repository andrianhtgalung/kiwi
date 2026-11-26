# Gelombang — Pemutar Musik ala Spotify

Aplikasi web pemutar musik dengan HTML, CSS, JavaScript, dan PHP (tanpa database, data disimpan di file JSON).

## Struktur folder

```
gelombang/
├── index.html        Halaman utama (struktur tampilan)
├── css/style.css     Semua gaya tampilan (tema gelap & terang, responsif HP)
├── js/app.js         Logika aplikasi: synthesizer musik, pemutar, playlist, antrean, jam
├── api/api.php       Backend: simpan playlist/lagu disukai, unggah & hapus lagu
├── data/             Dibuat otomatis: state.json (playlist dll), songs.json (daftar unggahan),
│                     users.php (akun), messages.php (pesan), attempts.php (pembatas percobaan login)
└── music/            File lagu yang diunggah
```

## Cara menjalankan

### Opsi 1 — XAMPP (Windows)
1. Salin folder `gelombang` ke `C:\xampp\htdocs\`.
2. Buka XAMPP Control Panel, klik **Start** pada **Apache**.
3. Buka browser ke `http://localhost/gelombang/`.

### Opsi 2 — Server bawaan PHP
Dari dalam folder `gelombang`, jalankan:

```
php -S localhost:8000 -d upload_max_filesize=50M -d post_max_size=55M
```

Lalu buka `http://localhost:8000/`.

### Tanpa PHP
`index.html` juga bisa dibuka langsung (klik dua kali). Aplikasi tetap jalan dalam **mode offline**:
playlist tersimpan di localStorage browser dan lagu yang diunggah hilang saat halaman ditutup.
Status mode terlihat di bagian bawah sidebar.

## Fitur
- 19 lagu bawaan yang disintesis langsung di browser (Web Audio API), 6 genre
- Play/pause, next/prev, seek, volume, mute, acak (shuffle), ulangi (semua / satu)
- Beranda, pencarian, halaman album, artis, dan mix per genre
- Lagu yang disukai, playlist (buat, edit, hapus, tambah/hapus lagu)
- Antrean: "Putar berikutnya" dan "Tambahkan ke antrean"
- Panel "Sedang diputar" dengan visualizer
- Unggah lagu sendiri (MP3, WAV, OGG, M4A, AAC, FLAC, OPUS, WEBM; maks. 50 MB), bisa drag & drop
- Jam real time dan tanggal dalam bahasa Indonesia
- **Akun**: daftar dan masuk (nama pengguna + kata sandi), keluar, sesi lewat cookie
- **Pesan**: cari pengguna lain, kirim pesan, daftar percakapan, penanda pesan belum dibaca (badge),
  pesan baru masuk otomatis (dicek tiap 3 detik). Enter = kirim, Shift+Enter = baris baru
- Pintasan keyboard: Spasi, ← →, N, P, L, /

## API (`api/api.php?action=...`)

| Aksi     | Metode | Keterangan                                              |
|----------|--------|---------------------------------------------------------|
| `ping`   | GET    | Cek server hidup                                        |
| `state`  | GET    | Ambil playlist, lagu disukai, riwayat, pengaturan       |
| `save`   | POST   | Simpan state (body JSON)                                |
| `songs`  | GET    | Daftar lagu unggahan                                    |
| `upload` | POST   | Unggah lagu (multipart: `file`, `title`, `artist`, `duration`) |
| `delete` | POST   | Hapus lagu unggahan (body JSON `{"id":"..."}`)          |
| `register` | POST | Buat akun (JSON: `username`, `password`, `display` opsional) |
| `login`  | POST   | Masuk (JSON: `username`, `password`)                    |
| `logout` | POST   | Keluar                                                  |
| `me`     | GET    | Akun yang sedang masuk (`user: null` kalau belum)       |
| `users`  | GET    | Cari pengguna (`?q=`), butuh login                      |
| `conversations` | GET | Daftar percakapan + jumlah belum dibaca, butuh login |
| `messages` | GET  | Isi percakapan (`?with=username&after=id`), butuh login. Membukanya menandai pesan masuk sebagai dibaca |
| `send`   | POST   | Kirim pesan (JSON: `to`, `text`), butuh login           |

## Catatan
- Kalau unggahan gagal karena ukuran file, naikkan `upload_max_filesize` dan `post_max_size` di `php.ini`
  (XAMPP: `C:\xampp\php\php.ini`), lalu restart Apache.
- Folder `data/` dan `music/` harus bisa ditulis oleh PHP.
- Font diambil dari Google Fonts; tanpa internet, tampilan memakai font sistem.
- Nama file `Artis - Judul.mp3` otomatis dipecah menjadi artis dan judul.

## Akun & pesan: catatan
- Fitur ini hanya aktif kalau PHP berjalan. Tanpa PHP (mode offline), menu Pesan disembunyikan.
- Pemutar musik tetap bisa dipakai tanpa masuk. Playlist dan lagu disukai masih bersama (satu untuk semua pengguna), belum per akun.
- Nama pengguna: 3–20 karakter (huruf, angka, `_`), tidak peka huruf besar/kecil. Kata sandi: 6–72 karakter, disimpan
  sebagai hash (`password_hash`), bukan teks asli. Pesan maksimal 1000 karakter.
- Pembatas: 8 kali gagal login per IP+nama pengguna dalam 10 menit, dan maksimal 10 pesan per 10 detik per pengguna.
- `users.php`, `messages.php`, dan `attempts.php` diawali baris PHP yang menolak akses langsung (hasilnya 403), jadi tetap
  aman walau memakai `php -S` yang tidak membaca `.htaccess`.
- Data pesan disimpan di satu file JSON: cukup untuk kelompok kecil (teman/kelas). Untuk pengguna banyak, pindahkan ke database.
- Pesan **tidak dienkripsi** dan bisa dibaca pemilik server. Kalau dipakai lewat internet, pasang HTTPS.
- Untuk mereset akun dan pesan, hapus `data/users.php`, `data/messages.php`, dan `data/attempts.php` (saat server mati).
