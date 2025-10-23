const pool = require('../config/db');

exports.create = async (data) => {
  console.log('Data recibida en el modelo:', data);
  const { producto, cupo_solicitado, franquicia, tasa, usuario_crea, usuario_actualiza } = data;
  console.log('Se crea la venta con la siguiente dat', data);

  const [result] = await pool.execute(
    'INSERT INTO ventas (producto, cupo_solicitado, franquicia, tasa, usuario_crea, usuario_actualiza) VALUES (?, ?, ?, ?, ?, ?)',
    [producto, cupo_solicitado, franquicia, tasa, usuario_crea, usuario_actualiza]
  );
  return result.insertId;
};

exports.getAll = async () => {
  const [rows] = await pool.execute(
    `SELECT v.*, u1.nombre AS creado_por, u2.nombre AS actualizado_por
     FROM ventas v
     JOIN users u1 ON v.usuario_crea = u1.id
     JOIN users u2 ON v.usuario_actualiza = u2.id
     ORDER BY v.id DESC`
  );
  return rows;
};

exports.getById = async (id) => {
  const [rows] = await pool.execute('SELECT * FROM ventas WHERE id=?', [id]);
  return rows[0];
};

exports.update = async (id, data) => {
  const { producto, cupo_solicitado, franquicia, tasa, usuario_actualiza } = data;
  const [result] = await pool.execute(
    `UPDATE ventas SET producto=?, cupo_solicitado=?, franquicia=?, tasa=?, usuario_actualiza=? WHERE id=?`,
    [producto, cupo_solicitado, franquicia, tasa, usuario_actualiza, id]
  );
  return result.affectedRows;
};

exports.remove = async (id) => {
  const [result] = await pool.execute('DELETE FROM ventas WHERE id=?', [id]);
  return result.affectedRows;
};
