# Books API — Tugas 6 (11 November 2025)

CRUD API sederhana menggunakan **Node.js + Express**.
Resource: `Book { id, title, author, year }` (ID berupa UUID).

## Cara Menjalankan
1. Pastikan Node.js >= 18 terpasang.
2. Buka terminal:
   ```bash
   cd books-api
   npm install
   npm run start
   # atau untuk auto-restart saat coding:
   npm run dev
   ```
3. Buka Postman dan import koleksi: `Books API.postman_collection.json`.
4. Base URL default: `http://localhost:3000`.

## Endpoint
- `GET /` — Health check
- `GET /api/books` — List semua buku
- `GET /api/books/:id` — Detail 1 buku (UUID)
- `POST /api/books` — Tambah buku (title, author, year:int)
- `PUT /api/books/:id` — Update sebagian/seluruh field
- `DELETE /api/books/:id` — Hapus buku

Validasi menggunakan **express-validator** dan error handling global sudah disediakan.
