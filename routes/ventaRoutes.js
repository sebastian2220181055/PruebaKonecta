const express = require('express');
const router = express.Router();
const ventaController = require('../controllers/ventaController');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// Todos los usuarios autenticados pueden crear y ver ventas
//router.use(auth, authorize('Administrador', 'Asesor'));
router.post('/', ventaController.create);
router.get('/', ventaController.getAll);
router.get('/:id', ventaController.getById);
router.put('/:id', ventaController.update);
router.delete('/:id', authorize('Administrador'), ventaController.remove);

module.exports = router;
