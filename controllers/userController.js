const bcrypt = require('bcryptjs');
const userModel = require('../models/userModel');

exports.create = async (req, res) => {
  try {
    const { nombre, correo, password, rol_id } = req.body;
    if (!nombre || !correo || !password || !rol_id)
      return res.status(400).json({ message: 'Campos obligatorios faltantes' });

    const hashed = await bcrypt.hash(password, 10);
    const id = await userModel.create({ nombre, correo, password: hashed, rol_id });
    res.status(201).json({ id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const users = await userModel.getAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

exports.getById = async (req, res) => {
  try {
    const user = await userModel.getById(req.params.id);
    if (!user) return res.status(404).json({ message: 'No encontrado' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

exports.update = async (req, res) => {
  try {
    const { nombre, correo, password, rol_id } = req.body;
    const hashed = password ? await bcrypt.hash(password, 10) : undefined;
    const affected = await userModel.update(req.params.id, {
      nombre,
      correo,
      password: hashed,
      rol_id,
    });
    if (!affected) return res.status(404).json({ message: 'No encontrado' });
    res.json({ message: 'Actualizado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};

exports.remove = async (req, res) => {
  try {
    const affected = await userModel.remove(req.params.id);
    if (!affected) return res.status(404).json({ message: 'No encontrado' });
    res.json({ message: 'Eliminado correctamente' });
  } catch (err) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
};
