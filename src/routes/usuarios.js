const express = require('express');
const router = express.Router();
const { registerUser, login, validarCorreo,enviarOTP, actualizarPasswordConOTP } = require('../controllers/usuario');

router.post('/register', registerUser);
router.post('/login', login);
router.post('/validarCorreo', validarCorreo);
router.post('/enviarOTP', enviarOTP);
router.post('/actualizarPasswordConOTP', actualizarPasswordConOTP);


module.exports = router;
