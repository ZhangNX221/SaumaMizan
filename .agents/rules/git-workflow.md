---
description: "Aturan alur kerja Git untuk SaumaMizan: Jangan commit atau push otomatis. Tunggu perintah eksplisit dari pengguna."
alwaysApply: true
---

# Aturan Alur Kerja Git (SaumaMizan)

1. **Tidak Ada Commit & Push Otomatis**:
   - Setelah mengedit kode atau memperbaiki bug, jangan langsung menjalankan `git commit` ataupun `git push`.
   - Cukup lakukan verifikasi lokal (`npm run build` / lint / dsb.) dan laporkan perubahannya kepada pengguna.

2. **Tunggu Instruksi Pengguna**:
   - Hanya jalankan `git commit` atau `git push` apabila pengguna secara eksplisit memberikan perintah untuk commit/push ke GitHub.
