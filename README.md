# Jurnal Trading

## Menjalankan
1. Install Node.js 18 atau lebih baru.
2. Salin `.env.example` menjadi `.env`, lalu isi `ANTHROPIC_API_KEY`.
3. Jalankan `npm start`, buka http://localhost:3000

Tanpa dependency tambahan (tidak perlu `npm install`).

## Fitur
- Modal awal, deposit, penarikan, dan input trade; saldo, statistik, kurva ekuitas, dan rekap otomatis.
- Impor dari foto/screenshot statement (dibaca lewat server.js) atau file CSV.
- Ekspor CSV. Data tersimpan di browser (localStorage).

## Catatan
- API key hanya ada di server.js/.env, jangan taruh di index.html.
- Foto dibaca otomatis, jadi selalu cek hasilnya sebelum menambahkannya ke jurnal.
- Impor CSV dan semua fitur lain tetap jalan walau index.html dibuka tanpa server.
