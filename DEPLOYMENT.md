# DEPLOYMENT: Panduan Deployment SaumaMizan

Panduan untuk v0.2.2+. Repo sudah dilengkapi `Dockerfile`, `.dockerignore`, CI GitHub Actions (`.github/workflows/ci.yml`), `.env.example`, `.nvmrc`, dan endpoint *health check* `/api/health`. Jalur utama tetap satu proses Node.js dengan penyimpanan SQLite lokal.

Build dan `npm start` sudah diuji secara lokal pada 23 Desember 2026. Contoh systemd, Nginx, dan cron di bawah adalah templat yang **belum diuji di server**.

## Prasyarat

- Node.js 22.18 atau lebih baru di jalur 22, beserta npm.
- Disk persisten yang dapat ditulis. Jangan memakai platform serverless atau disk sementara.
- HTTPS lewat reverse proxy. Cookie sesi memakai atribut `secure` di produksi.
- Akses internet saat instalasi dan build, termasuk ke Google Fonts.
- `sqlite3` CLI untuk cadangan berkas database.

Jalankan **satu proses per keluarga**. Pembatas percobaan masuk ada di memori proses.

## Environment

| Variabel | Contoh | Catatan |
|---|---|---|
| `SAUMAMIZAN_DB` | `/var/lib/saumamizan/saumamizan.db` | Gunakan path absolut di luar folder kode |
| `SAUMAMIZAN_ADMIN_PASSWORD` | `<sandi-kuat>` | Hanya berlaku saat database pertama dibuat |
| `PORT` | `3000` | Opsional |

Jika sandi awal tidak diatur, akun `admin` memakai sandi bawaan yang tercantum di README dan **wajib menggantinya** pada layar `/ganti-sandi` saat pertama kali masuk sebelum data keluarga dapat diakses. Atur variabelnya sebelum proses pertama kali dijalankan jika ingin langsung memakai sandi kuat sejak awal.

## Pemasangan di VPS

### 1. Ambil kode dan build

```bash
git clone https://github.com/ZhangNX221/SaumaMizan.git /opt/saumamizan
```

```bash
cd /opt/saumamizan && npm ci && npm run build
```

Jangan memakai `--omit=dev` sebelum build karena Tailwind dan TypeScript ada di `devDependencies`.

### 2. Siapkan pengguna dan folder data

```bash
sudo useradd --system --home /var/lib/saumamizan --create-home saumamizan
```

```bash
sudo chown -R saumamizan:saumamizan /opt/saumamizan /var/lib/saumamizan
```

Simpan environment di `/etc/saumamizan.env` dengan izin `600`.

### 3. Jalankan dengan systemd

`/etc/systemd/system/saumamizan.service`:

```ini
[Unit]
Description=SaumaMizan
After=network.target

[Service]
User=saumamizan
WorkingDirectory=/opt/saumamizan
EnvironmentFile=/etc/saumamizan.env
ExecStart=/usr/bin/npm start -- -- -H 127.0.0.1
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

Sesuaikan lokasi `npm` dengan hasil `command -v npm`. Opsi `-H 127.0.0.1` mencegah port aplikasi terbuka langsung ke jaringan.

```bash
sudo systemctl enable --now saumamizan
```

### 4. Pasang reverse proxy

```nginx
server {
    listen 443 ssl;
    server_name keuangan.example.com;
    # ssl_certificate dan ssl_certificate_key diatur di sini

    client_max_body_size 40m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Batas 40 MB mengikuti batas pemulihan cadangan SQL di aplikasi.

### 5. Periksa hasil

- `GET /api/health` membalas `200` dengan `{"status":"ok","database":"ok","schemaVersion":3}`.
- `/masuk` terbuka lewat HTTPS dan akun admin bisa masuk.
- `GET /api/saya` tanpa login membalas `{"user":null}`.
- Perubahan data tetap ada setelah service dimulai ulang.

## Database dan migrasi

Skema database dikelola lewat migrasi berversi di `backend/src/migrations.ts` dan dicatat di tabel `schema_migrations`. Migrasi yang belum terpasang dijalankan otomatis dalam transaksi saat database pertama kali dibuka, termasuk saat memperbarui dari database versi sebelumnya. Tetap buat cadangan sebelum memperbarui versi.

Jika database masih kosong, akun admin dan data contoh dibuat otomatis. Data contoh bisa dikosongkan lewat **Pengaturan → Cadangkan Data**.

## Docker dan Coolify

Tersedia `Dockerfile` multi-stage (Node 22 slim, pengguna non-root `node`, `VOLUME ["/data"]`, `SAUMAMIZAN_DB=/data/saumamizan.db`, serta `HEALTHCHECK` ke `/api/health`).

```bash
docker build -t saumamizan .
docker run -d --name saumamizan -p 3000:3000 \
  -v saumamizan-data:/data \
  -e SAUMAMIZAN_ADMIN_PASSWORD="<sandi-kuat>" \
  saumamizan
```

Pastikan memasang volume persisten pada `/data`, satu replika saja, dan terminasi HTTPS di reverse proxy/Coolify.

## Pembaruan

1. Buat cadangan database.
2. Ambil versi baru, lalu jalankan `npm ci` dan `npm run build`.
3. Mulai ulang service, masuk, dan periksa data.
4. Jika gagal, kembalikan kode ke tag sebelumnya. Pulihkan database hanya jika datanya ikut berubah.

## Backup

| Cara | Isi | Pemulihan |
|---|---|---|
| Cadangan SQL dari aplikasi | Semua data, akun, hash sandi, laporan, dan log; tanpa sesi | Dari menu yang sama |
| Cadangan JSON dari aplikasi | Data keuangan keluarga saja | Dari menu yang sama |
| `sqlite3 .backup` | Seluruh berkas database, termasuk sesi | Mengganti berkas saat aplikasi berhenti |

Database memakai mode WAL. **Jangan hanya menyalin `saumamizan.db`** saat aplikasi berjalan, karena data terbaru bisa masih berada di berkas `-wal`.

```bash
sqlite3 /var/lib/saumamizan/saumamizan.db ".backup '/var/backups/saumamizan.db'"
```

Jadwalkan perintah itu lewat cron dengan nama berkas bertanggal, simpan salinan di luar server, dan uji pemulihannya. Lindungi berkas cadangan karena berisi data keuangan dan hash sandi.

Pemulihan berkas: hentikan service → simpan database lama → hapus berkas `-wal` dan `-shm` lama → letakkan hasil cadangan → perbaiki kepemilikan → jalankan service.

## Troubleshooting

| Gejala | Penyebab dan tindakan |
|---|---|
| Login berhasil lalu kembali ke `/masuk` | Situs dibuka lewat HTTP sehingga cookie `secure` ditolak. Gunakan HTTPS |
| `No such built-in module: node:sqlite` | Versi Node terlalu lama. Pakai versi pada prasyarat |
| `ExperimentalWarning: SQLite` | Peringatan bawaan Node; aplikasi tetap berjalan |
| Data tampak kosong atau kembali ke contoh | Periksa `SAUMAMIZAN_DB`, direktori kerja, dan volume. Kemungkinan aplikasi membuat database baru |
| Sandi awal dari env tidak berlaku | Database sudah ada. Ganti sandi lewat aplikasi |
| `unable to open database file` atau `readonly` | Periksa izin tulis folder database, bukan hanya berkasnya |
| `database is locked` | Pastikan tidak ada proses lain yang menulis ke database yang sama |
| HTTP 413 saat pemulihan | Berkas melebihi 40 MB atau batas reverse proxy terlalu kecil |
| HTTP 429 saat masuk | Tunggu maksimal 5 menit |
| Data termuat ulang saat menyimpan | Perangkat lain menyimpan lebih dulu (409). Data terbaru dimuat; ulangi perubahan |
| Build gagal mengambil font | Periksa akses server ke Google Fonts |

Log service:

```bash
sudo journalctl -u saumamizan -n 100
```
