const express = require('express');
const router = express.Router();
const { listarSufijos } = require('../controllers/sufijos');

router.get('/', listarSufijos);

module.exports = router;