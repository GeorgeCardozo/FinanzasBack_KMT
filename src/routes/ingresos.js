const express = require('express');
const router = express.Router();
const {
  crearIngreso,
  actualizarIngreso,
  eliminarIngreso,
  listarIngresos,
  obtenerHistorialIngreso,
  agregarValorHistorial
} = require('../controllers/ingresos');

router.post('/', crearIngreso);
router.put('/:id', actualizarIngreso);
router.delete('/:id', eliminarIngreso);
router.get('/:usu_id', listarIngresos); // 👈 Consulta por usuario
router.get('/historial/:inu_id', obtenerHistorialIngreso); // 👈 Obtener historial de un ingreso
router.post('/historial', agregarValorHistorial); // 👈 Agregar valor al historial

module.exports = router;