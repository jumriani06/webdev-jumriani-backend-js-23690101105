Nama  : [Jumriani]
NIM   : [23690101105]
Kelas : [TekpenA]

PERTANYAAN 1:
Jelaskan secara singkat perbedaan tanggung jawab antara Front-End dan 
Back-End! (Gunakan analogi toko jika perlu).

JAWABAN:

Analogi Toko Buku:

FRONT-END (Etalase Toko - Yang Dilihat Pelanggan)
- Tampilan toko yang menarik
- Katalog buku dengan harga
- Formulir pemesanan yang mudah diisi
- Rak buku yang tertata rapi
- Papan informasi promo

Tanggung Jawab:
→ Menampilkan informasi dengan menarik
→ Memberikan pengalaman pengguna yang nyaman
→ Menyediakan interface untuk berinteraksi dengan sistem

BACK-END (Gudang & Kasir - Yang Tidak Terlihat)
- Pengelolaan stok buku di gudang
- Sistem pencatatan transaksi
- Database pelanggan
- Proses verifikasi pembayaran
- Keamanan data dan uang

Tanggung Jawab:
→ Memproses pesanan dan transaksi
→ Menyimpan dan mengelola data
→ Menjalankan logika bisnis
→ Menjaga keamanan sistem

Dalam Konteks Web:
- FRONT-END: HTML, CSS, JavaScript yang berjalan di browser user.
  Bertanggung jawab untuk tampilan dan interaksi user.

- BACK-END: Server (Node.js/PHP) yang memproses request, validasi data,
  akses database, dan logika bisnis yang tidak terlihat user.

Kesimpulan: Front-End adalah "wajah" aplikasi yang berinteraksi dengan user,
sedangkan Back-End adalah "otak" aplikasi yang memproses semua logika dan data.

================================================================================

PERTANYAAN 2:
Dalam pengiriman data form, apa perbedaan mendasar antara method GET dan POST? 
Kapan kita sebaiknya menggunakan POST?

JAWABAN:

Perbedaan Mendasar:

┌─────────────────┬──────────────────────┬──────────────────────┐
│     ASPEK       │         GET          │        POST          │
├─────────────────┼──────────────────────┼──────────────────────┤
│ Lokasi Data     │ Di URL (terlihat)    │ Di body (tersembunyi)│
│ Keamanan        │ Kurang aman          │ Lebih aman           │
│ Ukuran Data     │ Terbatas (~2KB)      │ Tidak terbatas       │
│ Caching         │ Bisa di-cache        │ Tidak di-cache       │
│ History Browser │ Tersimpan            │ Tidak tersimpan      │
│ Bookmark        │ Bisa                 │ Tidak bisa           │
└─────────────────┴──────────────────────┴──────────────────────┘

Contoh GET:
http://example.com/search?query=javascript&page=1
↑ Data terlihat jelas di URL

Contoh POST:
http://example.com/contact
[Data name="John" dan message="Halo" tersembunyi di body request]

Kapan Menggunakan POST?

1. MENGIRIM DATA SENSITIF
   - Password
   - Data pribadi (nama, alamat, nomor telepon)
   - Informasi kontak
   - Data finansial

2. MENGUBAH DATA DI SERVER
   - Insert data ke database
   - Update data
   - Delete data
   - Transaksi yang mengubah state

3. MENGIRIM DATA BESAR
   - Upload file
   - Form dengan banyak field
   - Text area yang panjang

4. OPERASI YANG TIDAK BOLEH DIULANG
   - Pembayaran
   - Registrasi akun
   - Kirim email/pesan

Kenapa Form Kontak Menggunakan POST?
✓ Data nama dan pesan bersifat pribadi (tidak perlu terlihat di URL)
✓ Mengirim pesan = operasi yang mengubah state di server
✓ Lebih aman dari sisi keamanan
✓ Data tidak perlu di-bookmark atau di-share

Kesimpulan: Gunakan GET untuk mengambil/menampilkan data, gunakan POST 
untuk mengirim data yang sensitif atau mengubah data di server.

================================================================================

PERTANYAAN 3:
Mengapa validasi input harus dilakukan di server (Back-End) meskipun sudah 
ada validasi di browser (Front-End)?

JAWABAN:

Alasan Utama:

1. USER DAPAT BYPASS VALIDASI FRONT-END

   Cara user melewati validasi browser:
   
   a) Matikan JavaScript di browser
      → Semua validasi JavaScript tidak berjalan
   
   b) Edit HTML dengan Developer Tools (F12)
      Contoh:
      <input required minlength="3">  →  <input>
      User bisa hapus atribut validasi!
   
   c) Kirim request langsung tanpa form
      Menggunakan tools seperti Postman, cURL, atau JavaScript console:
      
      fetch('/contact', {
        method: 'POST',
        body: 'name=A&message=BAD'  // Data tidak valid!
      });
   
   d) Menggunakan browser extension atau script untuk manipulasi form

2. KEAMANAN - FRONT-END TIDAK DAPAT DIPERCAYA

   - Semua kode JavaScript dapat dilihat dan dimodifikasi user
   - User memiliki kontrol penuh atas browser mereka
   - Browser yang berbeda = behavior yang berbeda
   - Kode front-end bisa di-hack atau di-inject

3. INTEGRITAS DATA & KONSISTENSI

   - Server adalah "single source of truth"
   - Semua data yang masuk database HARUS sudah valid
   - Mencegah data korup atau tidak konsisten
   - Menjamin business rules diterapkan dengan benar

4. PERLINDUNGAN DARI SERANGAN CYBER

   a) SQL Injection
      Input: name = "'; DROP TABLE users; --"
      Tanpa validasi server → Database bisa hancur!
   
   b) XSS (Cross-Site Scripting)
      Input: name = "<script>alert('Hacked')</script>"
      Tanpa sanitasi → Script jahat tereksekusi!
   
   c) Data Poisoning
      Input tidak valid masuk database → Sistem error

Analogi Keamanan:

Bayangkan Kastil dengan 2 Lapis Pertahanan:

[Pagar Luar]  ←  Validasi Front-End
    ↓ (Bisa dilompati/dibobol!)
[Penjaga Gerbang]  ←  Validasi Back-End
    ↓ (WAJIB lewat sini!)
[Kastil/Database]

Pagar (front-end) bisa dilompati, tapi penjaga (back-end) HARUS 
memeriksa SEMUA orang yang masuk!

Best Practice - Defense in Depth:

┌─────────────────────────────────────┐
│   VALIDASI FRONT-END (UX Layer)     │  ← Feedback cepat, UX bagus
│   • Alert kesalahan                 │
│   • Mencegah submit form invalid    │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│  VALIDASI BACK-END (Security Layer) │  ← WAJIB! Keamanan utama
│  • Cek SEMUA input tanpa kecuali    │
│  • Sanitasi data berbahaya          │
│  • Enforce business rules           │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│         DATABASE (Safe)             │  ← Data terjamin valid
└─────────────────────────────────────┘

Kesimpulan:

Validasi Front-End = Untuk USER EXPERIENCE (agar user tidak frustasi)
Validasi Back-End  = Untuk KEAMANAN (agar sistem tidak di-hack)

Rumus Keamanan Web:
Validasi Front-End + Validasi Back-End = Sistem Aman & User-Friendly

PRINSIP PENTING:
"Never trust user input. Always validate on the server."
(Jangan pernah percaya input user. Selalu validasi di server.)

================================================================================

CATATAN IMPLEMENTASI PADA TUGAS INI:

Node.js (Express):
✓ Validasi di server.js menggunakan if statement
✓ Cek panjang string dengan .length
✓ Return status 400 jika tidak valid
✓ Gunakan .trim() untuk hapus spasi

PHP:
✓ Validasi di process.php menggunakan if statement
✓ Sanitasi dengan htmlspecialchars() dan trim()
✓ Cek panjang string dengan strlen()
✓ Tampilkan error jika tidak valid

Kedua implementasi memastikan TIDAK ADA data invalid yang masuk ke sistem,
meskipun user berhasil bypass validasi front-end.
