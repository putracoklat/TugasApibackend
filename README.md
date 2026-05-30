# REST API Manajemen Produk

REST API sederhana untuk mengelola data produk menggunakan Express.js dan SQLite.

## Features

- ✅ CRUD Operations (Create, Read, Update, Delete)
- ✅ Input Validation
- ✅ SQLite Database
- ✅ JSON Response Format
- ✅ Error Handling

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: SQLite (better-sqlite3)
- **Development**: Nodemon

## Installation

### 1. Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/TugasAPI.git
cd TugasAPI
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Server

**Development Mode (dengan auto-reload):**
```bash
npm run dev
```

**Production Mode:**
```bash
npm start
```

Server akan berjalan di `http://localhost:3000`

## Database Schema

### Tabel: products
```sql
CREATE TABLE products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER NOT NULL,
  category TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## API Endpoints

### 1. GET /api/products
Menampilkan semua produk.

**Response:**
```json
{
  "success": true,
  "message": "Data produk berhasil diambil",
  "data": [
    {
      "id": 1,
      "name": "Nasi Goreng",
      "price": 25000,
      "stock": 50,
      "category": "Makanan",
      "created_at": "2025-05-30 10:30:45"
    }
  ]
}
```

### 2. GET /api/products/:id
Menampilkan produk berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Data produk berhasil diambil",
  "data": {
    "id": 1,
    "name": "Nasi Goreng",
    "price": 25000,
    "stock": 50,
    "category": "Makanan",
    "created_at": "2025-05-30 10:30:45"
  }
}
```

### 3. POST /api/products
Menambah produk baru.

**Request Body:**
```json
{
  "name": "Nasi Goreng",
  "price": 25000,
  "stock": 50,
  "category": "Makanan"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Produk berhasil ditambahkan",
  "data": {
    "id": 1,
    "name": "Nasi Goreng",
    "price": 25000,
    "stock": 50,
    "category": "Makanan"
  }
}
```

### 4. PUT /api/products/:id
Mengupdate data produk (harga/stok/kategori) berdasarkan ID.

**Request Body (opsional, update yang diinginkan):**
```json
{
  "price": 30000,
  "stock": 45
}
```

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil diupdate",
  "data": {
    "id": 1,
    "name": "Nasi Goreng",
    "price": 30000,
    "stock": 45,
    "category": "Makanan",
    "created_at": "2025-05-30 10:30:45"
  }
}
```

### 5. DELETE /api/products/:id
Menghapus produk berdasarkan ID.

**Response:**
```json
{
  "success": true,
  "message": "Produk berhasil dihapus",
  "data": {
    "id": 1,
    "name": "Nasi Goreng"
  }
}
```

## Contoh Penggunaan dengan cURL

### Get All Products
```bash
curl http://localhost:3000/api/products
```

### Get Product by ID
```bash
curl http://localhost:3000/api/products/1
```

### Add New Product
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Kopi Espresso",
    "price": 15000,
    "stock": 100,
    "category": "Minuman"
  }'
```

### Update Product
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 20000,
    "stock": 80
  }'
```

### Delete Product
```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Contoh Penggunaan dengan Postman

1. Import collection dari file atau buat request manual
2. Set method dan URL sesuai endpoint
3. Untuk POST/PUT, set body type ke JSON
4. Kirim request

## Error Handling

Setiap error response akan menampilkan format:
```json
{
  "success": false,
  "message": "Deskripsi error",
  "error": "Detail error (jika ada)"
}
```

## HTTP Status Codes

- `200 OK` - Request berhasil
- `201 Created` - Resource berhasil dibuat
- `400 Bad Request` - Input tidak valid
- `404 Not Found` - Resource tidak ditemukan
- `500 Internal Server Error` - Error server

## File Structure

```
TugasAPI/
├── server.js          # Main application file
├── products.db        # SQLite database (auto-generated)
├── package.json       # Dependencies
├── .gitignore        # Git ignore file
└── README.md         # Documentation
```

## Validasi Input

- **name**: Harus diisi (text)
- **price**: Harus diisi dan > 0
- **stock**: Harus diisi dan >= 0
- **category**: Harus diisi (text)

## Development

Untuk development dengan auto-reload:
```bash
npm run dev
```

Pastikan sudah install dependencies termasuk nodemon.

## License

ISC

## Author

Your Name

## Notes

- Database SQLite disimpan di file `products.db`
- Server menggunakan port 3000 (dapat diubah via environment variable `PORT`)
- Semua response dalam format JSON
