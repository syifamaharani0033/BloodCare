# BloodCare - Sistem Informasi Pengelolaan Donor Darah
Kelompok 19 - Desain UI/UX Pemrograman Web (STT-NF)

## Cara menjalankan
1. Buka folder ini di VS Code, jalankan **Live Server** pada `index.html` (butuh internet untuk CDN Tailwind, AdminLTE, Bootstrap).
2. Login admin: `admin` / `admin123` -> otomatis masuk ke `admin.html` (backend AdminLTE).
3. Reset data: buka Console browser, ketik `localStorage.clear()` lalu refresh.

## Frontend (Tailwind CSS) - index.html
Landing page, Promosi layanan, Form pendaftaran donor, Carousel, Login user.

## Backend (AdminLTE + Bootstrap) - admin.html
CRUD (5 modul), semuanya dengan tabel list + kotak pencarian + paginasi:
Data Pendonor, Stok Darah, Kegiatan, Layanan, Informasi.

Data disimpan di localStorage (prototype, tanpa server).
