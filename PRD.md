# PRD: SaumaMizan

Ringkasan produk sesuai implementasi v0.2.2. Rancangan awal yang lebih luas tersimpan di [PRD_SaumaMizan.md](PRD_SaumaMizan.md); sebagian isinya belum atau tidak dibangun.

## Ringkasan

SaumaMizan adalah aplikasi web keuangan keluarga Muslim yang dipasang di server sendiri. Aplikasi menggabungkan pencatatan harta dan arus kas, 12 kalkulator, skor kesehatan finansial, serta laporan. Satu instalasi melayani satu keluarga.

## Tujuan

- Menyatukan data keuangan keluarga dan kalkulator syariah di satu tempat.
- Menunjukkan kondisi keuangan lewat skor 0–100 dan rekomendasi.
- Membantu simulasi zakat, waris, pembiayaan murabahah, dan dana masa depan.
- Menjaga data tetap di server milik keluarga.

## Target pengguna

| Pengguna | Kebutuhan | Hak akses |
|---|---|---|
| Admin keluarga | Mencatat dan mengelola data, akun, laporan, dan cadangan | Baca dan ubah |
| Anggota keluarga | Memantau kondisi keuangan dan mencoba simulasi | Baca saja; boleh mengubah profil, preferensi, dan sandi akunnya sendiri |

## Fitur utama

### Kalkulator dan pencatatan

| Fitur | Cakupan |
|---|---|
| Cek Keuangan | Skor berbobot: dana darurat 25%, cicilan 25%, tabungan 20%, investasi 20%, zakat 10% |
| Zakat | Mal, profesi (bruto/neto), dan fitrah. Nisab mal 85 gram emas, tarif 2,5% |
| Waris | Pasangan, anak, ayah, dan ibu; mendukung 'aul dan gharrawain; wasiat maksimal 1/3 |
| Cicilan Syariah | Murabahah dengan margin flat |
| Dana Pensiun | Kebutuhan dana, setoran bulanan, dan 3 skenario |
| Investasi | Simulasi pertumbuhan dan kuesioner profil risiko (5 pertanyaan) |
| Haji & Umrah | Haji reguler, haji plus, dan umrah |
| Dana Darurat | Rekomendasi jumlah bulan sesuai tanggungan dan kestabilan penghasilan |
| Dana Pendidikan | Rencana beberapa anak, TK sampai S1 |
| Inflasi | Biaya masa depan, daya beli, dan imbal hasil riil |
| Arus Kas | Tambah dan hapus pemasukan atau pengeluaran bulanan |
| Total Harta | Tambah dan hapus aset serta liabilitas |

Sembilan kalkulator dapat menyimpan hasil ke riwayat. Arus Kas dan Total Harta langsung mengubah data keluarga, sedangkan Inflasi belum bisa disimpan.

### Pengelolaan

- Beranda: skor, kekayaan bersih, arus kas, target, dan akses cepat.
- Laporan: menyimpan salinan angka saat dibuat, lalu dicetak atau disimpan sebagai PDF lewat browser.
- Manajemen user, log aktivitas, dan cadangan SQL khusus admin. Ekspor JSON tersedia untuk semua akun, impor JSON hanya untuk admin.
- Parameter harga emas dan inflasi yang diisi manual.
- Tema terang, gelap, dan mengikuti sistem.

### Belum tersedia

- Pendaftaran mandiri, reset sandi lewat email, dan banyak keluarga dalam satu instalasi.
- Harga emas otomatis, notifikasi haul, peringatan defisit, dan pengingat haji.
- Tambah atau ubah target finansial dari UI. Target hanya ditampilkan.
- Ahli waris saudara, kakek/nenek, dan cucu; istri lebih dari satu; pembagian radd.

## User flow

1. **Masuk:** `/masuk` → `/dashboard`. Pengguna tanpa sesi yang membuka halaman aplikasi diarahkan ke `/masuk`.
2. **Persiapan admin:** masuk dengan akun awal → ganti sandi → isi profil dan anggota → perbarui harga emas → isi arus kas serta harta → buat akun anggota.
3. **Kalkulasi:** buka kalkulator → ubah nilai → hasil langsung dihitung → admin dapat menyimpan ke riwayat.
4. **Laporan:** admin membuat laporan → semua akun dapat membuka dan mencetaknya.
5. **Pemulihan:** admin mengunggah cadangan SQL → data diganti → semua sesi berakhir → masuk ulang.

Panduan awal di `/onboarding` terdiri dari 5 langkah. Hanya langkah 1 (identitas keluarga) yang menerima input; langkah lain menampilkan ringkasan data.

## Kebutuhan non-fungsional

| Aspek | Kondisi saat ini |
|---|---|
| Keamanan | Hash scrypt, cookie `httpOnly` dan `sameSite=lax`, `secure` di produksi, sesi 14 hari, 8 percobaan masuk per 5 menit per nama pengguna |
| Integritas | Validasi server, transaksi SQLite, dan penolakan versi basi (409) |
| Privasi | Data di server sendiri, tanpa layanan eksternal saat aplikasi berjalan |
| Aksesibilitas | Fokus terlihat, area sentuh minimal 44px, dan dukungan `prefers-reduced-motion`. Belum diaudit resmi |
| Responsif | Sidebar desktop dan navigasi bawah di ponsel |
| Skala | Satu proses per keluarga; pembatas percobaan disimpan di memori proses |
| Bahasa dan mata uang | Bahasa Indonesia dan rupiah |

Belum ada target performa atau ketersediaan yang diukur.

## Gambaran data

| Kelompok | Tabel |
|---|---|
| Keluarga | `family`, `members`, `settings` |
| Keuangan | `cash_flow`, `assets`, `liabilities`, `goals` |
| Hasil | `calculations`, `reports` |
| Akses dan audit | `users`, `sessions`, `activity` |

## API

| Endpoint | Metode | Akses |
|---|---|---|
| `/api/masuk` | `POST` masuk, `DELETE` keluar | Publik |
| `/api/saya` | `GET` | Publik; `user: null` tanpa sesi |
| `/api/saya` | `PATCH` profil dan preferensi | Semua akun |
| `/api/saya/sandi` | `POST` | Semua akun |
| `/api/keluarga` | `GET` / `PUT` | Semua akun / admin |
| `/api/laporan` | `GET` / `POST` | Semua akun / admin |
| `/api/laporan/[id]` | `GET` / `DELETE` | Semua akun / admin |
| `/api/pengguna` | `GET`, `POST` | Admin |
| `/api/pengguna/[id]` | `PATCH`, `DELETE` | Admin |
| `/api/aktivitas` | `GET` dengan `limit` dan `before` | Admin |
| `/api/cadangan` | `GET` unduh, `POST` pulihkan SQL | Admin |

Hasil kalkulator bersifat simulasi. Untuk kasus waris khusus, aplikasi sendiri menyarankan konsultasi dengan ahli fikih mawaris.
