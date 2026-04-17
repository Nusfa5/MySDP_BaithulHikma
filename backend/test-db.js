const mysql = require('mysql2/promise');
async function test() {
  try {
    const db = mysql.createPool({ host: 'localhost', user: 'root', password: 'DKptWaIs21@TH', database: 'education_db' });
    const [rows] = await db.query('SHOW TABLES;');
    console.log("Tables:", rows);
    process.exit(0);
  } catch (err) {
    console.error("DB Error:", err.message);
    process.exit(1);
  }
}
test();
