# DESIGN: Sistem Desain SaumaMizan

Diambil dari kode antarmuka SaumaMizan. Sumber utama: [globals.css](frontend/src/app/globals.css), [PageShell.tsx](frontend/src/components/ui/PageShell.tsx), [CalculatorShell.tsx](frontend/src/components/ui/CalculatorShell.tsx), dan [Logo.tsx](frontend/src/components/ui/Logo.tsx).

## Karakter

Tenang, rapi, dan mudah dibaca. Hijau menjadi warna aksi, emas menjadi aksen, dan navy menjadi warna teks. Kartu dibedakan terutama oleh garis tepi.

## Warna

Nama kelas Tailwind tetap `emerald`, `amber`, dan `gray`, tetapi nilainya diganti dengan warna merek.

| Tingkat | Emerald | Amber | Gray |
|---|---|---|---|
| 50 | `#eef9f4` | `#fbf7e9` | `#f5f7fa` |
| 100 | `#d8f2e6` | `#f6ecca` | `#ecf0f5` |
| 200 | `#b3e4cf` | `#ecd996` | `#dce3eb` |
| 300 | `#80cfb1` | `#dfc25f` | `#c3cdd9` |
| 400 | `#47b38e` | `#d1ab3f` | `#5d6c82` |
| 500 | `#1f9774` | `#b8902f` | `#4f5f75` |
| 600 | `#0b7d5e` | `#967020` | `#42526a` |
| 700 | `#086b50` | `#7c5c1d` | `#31425b` |
| 800 | `#0a5744` | `#664b1c` | `#1f3048` |
| 900 | `#0a4738` | `#573f1c` | `#12263d` |
| 950 | `#042a21` | `#33230c` | `#0a1829` |

| Peran | Pemakaian |
|---|---|
| Aksi utama | `emerald-700`, hover `emerald-800` |
| Aktif atau berhasil | Latar `emerald-50`, teks `emerald-800/900` |
| Perhatian | Latar `amber-50`, garis `amber-200`, teks `amber-900` |
| Bahaya atau utang | Palet `rose` bawaan Tailwind |
| Latar halaman | `gray-50` |
| Permukaan kartu | Putih dengan garis `gray-200` |
| Teks utama / pendukung | `gray-900` / `gray-500` |
| Warna khusus logo | Navy `#1c395b`, hijau `#086b50`, emas `#c5a157`, emas terang `#d1ab3f` |

### Mode gelap

| Peran | Nilai |
|---|---|
| Halaman | `#0B0F17` |
| Permukaan | `#131B2A` |
| Permukaan terangkat | `#1C2638` |
| Permukaan cekung dan input | `#0E1420` |
| Garis | `#222E42` |
| Teks utama | `#F1F5F9` |

Tema dipilih lewat kelas `.dark` pada `<html>` dengan opsi terang (default), gelap, dan sistem. Banyak warna gelap diterapkan lewat selector `!important` di `globals.css`. Selector wildcard baru wajib mengecualikan kelas bervarian, misalnya `:not([class*=":bg-emerald-50"])`.

## Tipografi

Font: **Plus Jakarta Sans**. Angka memakai `tabular-nums`.

| Elemen | Ukuran |
|---|---|
| Judul hero | `2.25rem`, menjadi `text-5xl` mulai `sm` |
| Judul kalkulator | `text-2xl`, menjadi `text-3xl` mulai `sm`, bold |
| Judul halaman `PageShell` | `text-2xl` bold |
| Angka metrik | `text-2xl` sampai `text-4xl` bold |
| Judul kartu | `text-sm`, `text-[15px]`, atau `text-base` bold |
| Isi dan kontrol | `text-sm` atau `text-[13px]` |
| Keterangan | `text-xs` atau `text-[11px]` |

`font-extrabold` dan `font-black` dipetakan ke bobot 700, sehingga tampil sama dengan `font-bold`.

## Spacing dan bentuk

- Jarak antarbagian: `space-y-6` atau `space-y-8`. Jarak grid umum: `gap-4` atau `gap-5`.
- Padding halaman: `px-5 py-8`, menjadi `px-8` mulai `sm`. Padding kartu: `p-5` atau `p-6`.
- Radius: `rounded-lg` untuk kontrol, `rounded-xl` untuk kartu, `rounded-2xl` untuk kartu metrik kalkulator, `rounded-full` untuk avatar dan batang progres.
- Bayangan: `shadow-sm` sangat tipis; `shadow-lg` dan `shadow-xl` untuk elemen melayang.

## Komponen utama

| Komponen | Ketentuan |
|---|---|
| `AppShell` | Navbar, sidebar, isi, dan navigasi ponsel |
| `PageShell` | Halaman pengaturan, laporan, log, dan pengguna; lebar `max-w-4xl` |
| `Card` | `rounded-xl`, garis tepi, `p-6`; tersedia nada `danger` |
| `Field` + `inputClass` | Label 13px semibold, input `rounded-lg`, fokus garis `emerald-600` |
| `primaryButtonClass` | Hijau, `rounded-lg`, `px-5 py-2.5`, 13px bold |
| Tombol sekunder | Garis `gray-300`, latar transparan |
| `Notice` | Pesan berhasil atau galat dengan `role` yang sesuai |
| `ReadOnlyNotice` | Pemberitahuan untuk akun anggota |
| `Modal` | `<dialog>` native, `max-w-sm`, latar gelap dengan blur ringan |
| `CalculatorShell` | Header kalkulator, `MetricCard`, `CalculatorCard`, `SaveCalculationButton`, dan `DataSourceNotice` bersama untuk 12 kalkulator |
| `ThemeToggle` | Versi ringkas di navbar dan segmented di pengaturan serta menu ponsel |
| Grafik Recharts | Garis utama `#1f9774`; teks dan grid mengikuti tema |

Seluruh 12 halaman kalkulator dan pencatatan sudah memakai komponen bersama dari `CalculatorShell.tsx` dan `PageShell.tsx`.

## Ikonografi dan logo

- Ikon berasal dari `lucide-react`: 16px di menu dan tombol, 20px di navigasi bawah, 28px di judul kalkulator.
- Ikon dekoratif memakai `aria-hidden="true"`; tombol yang hanya berisi ikon wajib punya `aria-label`.
- Logo berupa neraca dalam bingkai lengkung dengan bulan sabit dan bintang. Berkas mandiri: [logo.svg](logo.svg). Versi komponen: `LogoMark` dan `Logo`.
- Di mode gelap, komponen logo mencerahkan hijau dan navy. `logo.svg` memakai warna tetap untuk latar terang.
- Halaman masuk memakai motif bintang delapan dan lengkung mihrab di panel hijau tua.

## Layout responsif

| Lebar | Perilaku |
|---|---|
| Di bawah 640px | Umumnya satu kolom; nama akun disembunyikan |
| `sm` 640px | Grid 2–4 kolom, padding lebih lebar |
| `md` 768px | Navigasi halaman depan tampil |
| `lg` 1024px | Sidebar 240px tampil, navigasi bawah hilang, grid kalkulator memakai beberapa kolom |

- Navbar aplikasi setinggi 56px dan menempel di atas. Navigasi bawah setinggi 64px dengan dukungan *safe area*.
- Navigasi bawah: Beranda, Keuangan, Menu, Zakat, Profil. Tombol Menu membuka lembar maksimal 85dvh.
- Lebar isi: `max-w-6xl` untuk beranda dan kalkulator, `max-w-5xl` untuk detail laporan, `max-w-4xl` untuk `PageShell`.
- Pada perangkat sentuh, area tekan minimal 44px dan ukuran huruf input 16px.

## Gerak

Gerak khas aplikasi adalah neraca yang berayun lalu seimbang. Transisi lain singkat: halaman 180 ms, dialog 220 ms, lembar menu 300 ms, dan batang progres 700 ms. `prefers-reduced-motion` mematikan animasi neraca dan batang, serta menyederhanakan animasi panel menjadi pudar.
