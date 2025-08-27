const express = require('express');
const router = express.Router();
const { crearIngreso, actualizarIngreso, eliminarIngreso, listarIngresos } = require('../controllers/ingresos');

router.post('/', crearIngreso);
router.put('/:id', actualizarIngreso);
router.delete('/:id', eliminarIngreso);
router.get('/:usu_id', listarIngresos); // 👈 Consulta por usuario

module.exports = router;