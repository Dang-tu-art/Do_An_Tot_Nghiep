const mysql = require('mysql2/promise');
require('dotenv').config(); // Bắt buộc nằm trên cùng

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS || '27112004',
  database: process.env.DB_NAME || 'phone_store_db',
  ssl: {
    rejectUnauthorized: false
  },
  connectTimeout: 20000,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  waitForConnections: true,
  connectionLimit: 4,
  queueLimit: 0,
  maxIdle: 2,
  idleTimeout: 30000
});

pool.getConnection()
  .then(conn => {
    console.log('✅ Kết nối CSDL MySQL thành công!');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Lỗi kết nối MySQL:', err.message);
  });

module.exports = pool;