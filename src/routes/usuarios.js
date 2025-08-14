const express = require('express');
const router = express.Router();
const { registerUser, login,enviarOTP,verificarOTP, actualizarPasswordConOTP } = require('../controllers/usuario');

router.post('/register', registerUser);
router.post('/login', login);
router.post('/verificarOTP', verificarOTP);
// router.post('/validarCorreo', validarCorreo);
router.post('/enviarOTP', enviarOTP);
router.post('/actualizarPasswordConOTP', actualizarPasswordConOTP);


module.exports = router;
