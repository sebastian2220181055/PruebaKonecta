const pool = require('../config/db');

exports.create = async (data) => {
  const { nombre, correo, password, rol_id } = data;
  const [result] = await pool.execute(
    'INSERT INTO users (nombre, correo, password, rol_id) VALUES (?, ?, ?, ?)',
    [nombre, correo, password, rol_id]
  );
  return result.insertId;
};

exports.getAll = async () => {
  const [rows] = await pool.execute(
    'SELECT u.id, u.nombre, u.correo, r.nombre AS rol, u.created_at, u.updated_at FROM users u JOIN roles r ON u.rol_id = r.id ORDER BY u.id DESC'
  );
  return rows;
};

exports.getById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT u.id, u.nombre, u.correo, r.nombre AS rol, u.created_at, u.updated_at FROM users u JOIN roles r ON u.rol_id = r.id WHERE u.id = ?',
    [id]
  );
  return rows[0];
};

exports.update = async (id, data) => {
  const { nombre, correo, password, rol_id } = data;
  const [result] = await pool.execute(
    'UPDATE users SET nombre=?, correo=?, password=?, rol_id=? WHERE id=?',
    [nombre, correo, password, rol_id, id]
  );
  return result.affectedRows;
};

exports.remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM users WHERE id=?', [id]);
  return result.affectedRows;
};

exports.findByCorreo = async (correo) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE correo=?', [correo]);
  return rows[0];
};

exports.findByUsername = async (username) => {
  const [rows] = await pool.execute('SELECT * FROM users WHERE username=?', [username]);
  return rows[0];
};
