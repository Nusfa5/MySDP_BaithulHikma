require('dotenv').config();
const mysql = require('mysql2/promise'); // Use promise-based connection

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'DKptWaIs21@TH',
  database: process.env.DB_NAME || 'education_db'
});

module.exports = db;
