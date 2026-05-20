const express = require('express');
const router = express.Router();
const { 
  registerUser, 
  login,
  enviarOTP,
  verificarOTP, 
  actualizarPasswordConOTP,
  actualizarPerfilUsuario,
  actualizarPasswordUsuario
} = require('../controllers/usuario');

router.post('/register', registerUser);
router.post('/login', login);
router.post('/verificarOTP', verificarOTP);
router.post('/enviarOTP', enviarOTP);
router.post('/actualizarPasswordConOTP', actualizarPasswordConOTP);
router.put('/perfil', actualizarPerfilUsuario);
router.put('/password', actualizarPasswordUsuario);


module.exports = router;
