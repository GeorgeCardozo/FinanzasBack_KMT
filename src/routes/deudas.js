const express = require('express');
const router = express.Router();
const {
  crearDeuda,
  actualizarDeuda,
  eliminarDeuda,
  listarDeudas,
  listarTarjetas,
  crearTarjeta,
  obtenerHistorialDeuda,
  agregarValorHistorialDeuda
} = require('../controllers/deudas');

router.post('/', crearDeuda);
router.put('/:id', actualizarDeuda);
router.delete('/:id', eliminarDeuda);
router.get('/:usu_id', listarDeudas);
router.get('/tarjetas/:usu_id', listarTarjetas);
router.post('/tarjetas', crearTarjeta);
router.get('/historial/:deu_id', obtenerHistorialDeuda);
router.post('/historial', agregarValorHistorialDeuda);

module.exports = router;
