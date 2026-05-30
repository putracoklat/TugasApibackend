const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Initialize Database
const dbPath = path.join(__dirname, 'products.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Create table if not exists
db.run(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    stock INTEGER NOT NULL,
    category TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// GET /api/products - Menampilkan semua produk
app.get('/api/products', (req, res) => {
  try {
    db.all('SELECT * FROM products', (err, rows) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Terjadi kesalahan saat mengambil data produk',
          error: err.message
        });
      }
      
      res.status(200).json({
        success: true,
        message: 'Data produk berhasil diambil',
        data: rows
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data produk',
      error: error.message
    });
  }
});

// GET /api/products/:id - Menampilkan produk berdasarkan ID
app.get('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Terjadi kesalahan saat mengambil data produk',
          error: err.message
        });
      }

      if (!row) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan'
        });
      }

      res.status(200).json({
        success: true,
        message: 'Data produk berhasil diambil',
        data: row
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengambil data produk',
      error: error.message
    });
  }
});

// POST /api/products - Menambah produk baru
app.post('/api/products', (req, res) => {
  try {
    const { name, price, stock, category } = req.body;

    // Validasi input
    if (!name || !price || stock === undefined || !category) {
      return res.status(400).json({
        success: false,
        message: 'Semua field harus diisi (name, price, stock, category)'
      });
    }

    if (typeof price !== 'number' || price <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Harga harus berupa angka positif'
      });
    }

    if (typeof stock !== 'number' || stock < 0) {
      return res.status(400).json({
        success: false,
        message: 'Stok harus berupa angka non-negatif'
      });
    }

    db.run(
      'INSERT INTO products (name, price, stock, category) VALUES (?, ?, ?, ?)',
      [name, price, stock, category],
      function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan saat menambahkan produk',
            error: err.message
          });
        }

        res.status(201).json({
          success: true,
          message: 'Produk berhasil ditambahkan',
          data: {
            id: this.lastID,
            name,
            price,
            stock,
            category
          }
        });
      }
    );
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menambahkan produk',
      error: error.message
    });
  }
});

// PUT /api/products/:id - Mengupdate data produk berdasarkan ID
app.put('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, stock, category } = req.body;

    // Cek apakah produk ada
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, existingProduct) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Terjadi kesalahan saat mengupdate produk',
          error: err.message
        });
      }

      if (!existingProduct) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan'
        });
      }

      // Validasi input jika ada
      if (price !== undefined) {
        if (typeof price !== 'number' || price <= 0) {
          return res.status(400).json({
            success: false,
            message: 'Harga harus berupa angka positif'
          });
        }
      }

      if (stock !== undefined) {
        if (typeof stock !== 'number' || stock < 0) {
          return res.status(400).json({
            success: false,
            message: 'Stok harus berupa angka non-negatif'
          });
        }
      }

      // Update hanya field yang diberikan
      const updates = [];
      const values = [];

      if (name !== undefined) {
        updates.push('name = ?');
        values.push(name);
      }
      if (price !== undefined) {
        updates.push('price = ?');
        values.push(price);
      }
      if (stock !== undefined) {
        updates.push('stock = ?');
        values.push(stock);
      }
      if (category !== undefined) {
        updates.push('category = ?');
        values.push(category);
      }

      if (updates.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Tidak ada data yang diupdate'
        });
      }

      values.push(id);
      const updateQuery = `UPDATE products SET ${updates.join(', ')} WHERE id = ?`;
      
      db.run(updateQuery, values, function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan saat mengupdate produk',
            error: err.message
          });
        }

        // Get updated product
        db.get('SELECT * FROM products WHERE id = ?', [id], (err, updatedProduct) => {
          if (err) {
            return res.status(500).json({
              success: false,
              message: 'Terjadi kesalahan saat mengambil data produk',
              error: err.message
            });
          }

          res.status(200).json({
            success: true,
            message: 'Produk berhasil diupdate',
            data: updatedProduct
          });
        });
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat mengupdate produk',
      error: error.message
    });
  }
});

// DELETE /api/products/:id - Menghapus produk berdasarkan ID
app.delete('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Cek apakah produk ada
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, product) => {
      if (err) {
        return res.status(500).json({
          success: false,
          message: 'Terjadi kesalahan saat menghapus produk',
          error: err.message
        });
      }

      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Produk tidak ditemukan'
        });
      }

      db.run('DELETE FROM products WHERE id = ?', [id], function(err) {
        if (err) {
          return res.status(500).json({
            success: false,
            message: 'Terjadi kesalahan saat menghapus produk',
            error: err.message
          });
        }

        res.status(200).json({
          success: true,
          message: 'Produk berhasil dihapus',
          data: {
            id: parseInt(id),
            name: product.name
          }
        });
      });
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Terjadi kesalahan saat menghapus produk',
      error: error.message
    });
  }
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Selamat datang di REST API Manajemen Produk',
    version: '1.0.0',
    endpoints: {
      'GET /api/products': 'Menampilkan semua produk',
      'GET /api/products/:id': 'Menampilkan produk berdasarkan ID',
      'POST /api/products': 'Menambah produk baru',
      'PUT /api/products/:id': 'Mengupdate data produk',
      'DELETE /api/products/:id': 'Menghapus produk'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint tidak ditemukan'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log(`Database: ${dbPath}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\nMenutup server...');
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err);
    } else {
      console.log('Database connection closed');
    }
    process.exit(0);
  });
});
