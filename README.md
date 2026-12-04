# Sanggar Putra Satria Laras

Situs publik dan panel pengelola Sanggar Putra Satria Laras, dibangun dengan Laravel 13, Breeze, Inertia 2, React 19, Tailwind CSS 4, dan MySQL. Aset dan data awal berasal dari proyek profil sanggar sebelumnya.

## Siapkan aplikasi

Gunakan PHP 8.4+, Composer, Node.js 22.12+ atau 24 LTS, dan MySQL 8.0+. Buat basis data dengan nama `satrialaras_profile`, lalu isi kredensial MySQL dan alamat situs di `.env`.

```sh
cp -n .env.example .env && composer install && npm ci --ignore-scripts && php artisan key:generate --no-interaction && php artisan migrate --seed && php artisan sanggar:buat-pengelola
```

Jalankan perintah tersebut dari akar proyek saat instalasi baru. Untuk mereset kata sandi akun yang sudah ada, pakai `php artisan sanggar:buat-pengelola --atur-ulang`. Kata sandi dimasukkan melalui prompt terminal.

## Pengelolaan konten

Masuk di `/masuk`. Dari `/pengelola`, admin dapat mengatur program sanggar, jadwal, galeri, video, wawasan, serta memperbarui alamat dan narahubung. Jadwal sebelum tanggal hari ini di zona WIB otomatis masuk arsip. Foto disimpan di penyimpanan lokal privat dan dapat diakses melalui situs setelah terbit. Video memerlukan tautan HTTPS. Wawasan menyediakan daftar artikel dengan pencarian judul, kata kunci, dan topik. Pengelola dapat menyimpan draf atau menerbitkan artikel dengan naskah berformat, nama penulis dan foto sampul opsional. Ringkasan yang sudah terbit tetap dapat dibaca.

Untuk instalasi yang sudah berjalan, terapkan skema publikasi dengan `php artisan migrate` sebelum memakai versi ini.

## Menjalankan situs

Jalankan `composer run dev` untuk pengembangan lokal. URL bawaan adalah `http://localhost:8000`.

Pada deploy, arahkan document root ke `public/`, isi `APP_URL` dengan asal URL situs, dan gunakan direktori penyimpanan persisten untuk `storage/app/private`. Jalankan `npm run build` di runner yang menyiapkan aset. Perintah itu menghasilkan aset klien dan bundel SSR. Jalankan `php artisan inertia:start-ssr` sebagai proses yang diawasi pada host aplikasi agar halaman publik dikirim sebagai HTML lengkap. Gunakan `php artisan inertia:stop-ssr` sebelum proses SSR dimulai ulang saat deploy. Jika SSR berada di host lain, isi `INERTIA_SSR_URL` dengan URL layanan yang dapat dijangkau aplikasi. Jika bundel SSR hanya tersedia di host SSR, isi juga `INERTIA_SSR_ENSURE_BUNDLE_EXISTS=false`. Port SSR digunakan melalui jaringan internal.
