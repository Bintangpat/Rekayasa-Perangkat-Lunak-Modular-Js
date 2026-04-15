1. Sebelum menjalankan program, pastikan laptop harus sudah terinstall:

Node.js (Versi minimal v16.x atau yang lebih baru)

Git (Untuk melakukan cloning repository)

2. Inisialisasi Project
   Karena program ini menggunakan ES Modules (import/export), pastikan file package.json sudah terkonfigurasi. Jika kamu baru pertama kali menjalankan di laptop baru, pastikan file tersebut ada. Jika belum ada, buat file package.json dan tambahkan:

JSON
{
"type": "module"
}

3. Menjalankan Program
   Kamu tidak perlu menginstall library eksternal karena program ini hanya menggunakan modul bawaan Node.js (readline & process). Cukup jalankan perintah berikut:

Bash
node main.js

contoh PS D:\Projects\Rekayasa Perangkat Lunak Modular> node main.js
=== Program Hitung Luas Bangun Datar ===

1. Persegi
2. Lingkaran
3. Segitiga

Pilih menu (1-3): 2
Masukkan jari-jari: 12

> Luas Lingkaran: 452.39
