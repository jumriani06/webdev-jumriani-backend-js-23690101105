// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware untuk parsing data form
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware untuk serve static files dari folder public
app.use(express.static('public'));

// Route GET / - Tampilkan halaman index.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route POST /contact - Proses data form
app.post('/contact', (req, res) => {
  const { name, message } = req.body;

  // Validasi input
  // Cek apakah name dan message ada
  if (!name || !message) {
    return res.status(400).send('Error: Nama dan Pesan harus diisi!');
  }

  // Trim whitespace
  const trimmedName = name.trim();
  const trimmedMessage = message.trim();

  // Validasi panjang karakter
  if (trimmedName.length < 3) {
    return res.status(400).send('Error: Nama minimal harus 3 karakter!');
  }

  if (trimmedMessage.length < 10) {
    return res.status(400).send('Error: Pesan minimal harus 10 karakter!');
  }

  // Jika validasi berhasil, kirim response
  res.send(`Terima kasih ${trimmedName}, pesan Anda: ${trimmedMessage} telah diterima.`);
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});