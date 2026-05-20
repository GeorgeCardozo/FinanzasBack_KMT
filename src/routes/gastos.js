const express = require('express');
const router = express.Router();
const {
  crearGasto,
  actualizarGasto,
  eliminarGasto,
  listarGastos,
  obtenerHistorialGasto,
  agregarValorHistorialGasto
} = require('../controllers/gastos');

router.post('/', crearGasto);
router.put('/:id', actualizarGasto);
router.delete('/:id', eliminarGasto);
router.get('/:usu_id', listarGastos);
router.get('/historial/:gau_id', obtenerHistorialGasto);
router.post('/historial', agregarValorHistorialGasto);

module.exports = router;
