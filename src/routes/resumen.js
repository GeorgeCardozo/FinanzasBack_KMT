const express = require('express');
const router = express.Router();
const { obtenerResumenFinanciero } = require('../controllers/resumen');

router.get('/:usu_id', obtenerResumenFinanciero);

module.exports = router;
