const ventaModel = require('../models/ventaModel');

exports.create = async (req, res) => {
  console.log('Usuario que crea la venta:', req.body);  
  try {
    const data = { ...req.body };
      console.log('entro al try');  
    const id = await ventaModel.create(data);
    res.status(201).json({ id });
  } catch (err) {
      console.log('Error en la creación de la venta:', err);
    res.status(500).json({ message: 'Error al crear venta' });
  }

};

exports.getAll = async (req, res) => {
  try {
    const ventas = await ventaModel.getAll();
    res.json(ventas);
  } catch (err) {
    res.status(500).json({ message: 'Error al listar ventas' });
  }
};

exports.getById = async (req, res) => {
  try {
    const venta = await ventaModel.getById(req.params.id);
    if (!venta) return res.status(404).json({ message: 'No encontrada' });
    res.json(venta);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener venta' });
  }
};

exports.update = async (req, res) => {
  try {
    const data = { ...req.body, usuario_actualiza: req.user.id };
    const affected = await ventaModel.update(req.params.id, data);
    if (!affected) return res.status(404).json({ message: 'No encontrada' });
    res.json({ message: 'Venta actualizada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al actualizar venta' });
  }
};

exports.remove = async (req, res) => {
  try {
    const affected = await ventaModel.remove(req.params.id);
    if (!affected) return res.status(404).json({ message: 'No encontrada' });
    res.json({ message: 'Venta eliminada' });
  } catch (err) {
    res.status(500).json({ message: 'Error al eliminar venta' });
  }
};

