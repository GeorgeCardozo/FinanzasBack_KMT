const express = require('express');
const router = express.Router();
const { listarPeriodicidad } = require('../controllers/periodicidad');

router.get('/', listarPeriodicidad);

module.exports = router;