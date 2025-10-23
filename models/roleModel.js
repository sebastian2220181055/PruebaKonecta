const pool = require('../config/db');

exports.getAll = async () => {
  const [rows] = await pool.execute('SELECT * FROM roles');
  return rows;
};