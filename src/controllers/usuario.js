// controllers/usuario.js
const { Usuario } = require('../../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const registerUser = async (req, res) => {
  try {
    const {
      usu_nombre,
      usu_apellido,
      usu_email,
      usu_password,
      usu_telefono,
      usu_telefonoSufijo,
      usu_fechaNacimiento
    } = req.body;

    if (!usu_nombre || !usu_apellido || !usu_email || !usu_password) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    const existingUser = await Usuario.findOne({ where: { usu_email } });
    if (existingUser) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    const hashedPassword = await bcrypt.hash(usu_password, 10);

    const newUser = await Usuario.create({
      usu_nombre,
      usu_apellido,
      usu_email,
      usu_password: hashedPassword,
      usu_telefono,
      usu_telefonoSufijo,
      usu_fechaNacimiento,
      usu_fechacreacion: new Date(),
      usu_fechaactualizacion: new Date(),
    });

    return res.status(201).json({
      message: 'Usuario registrado correctamente',
      user: {
        id: newUser.id,
        usu_nombre: newUser.usu_nombre,
        usu_email: newUser.usu_email
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al registrar el usuario' });
  }
};

const login = async (req, res) => {
  const { usu_email, usu_password } = req.body;

  try {
    // Buscar por el correo correcto
     const usuario = await Usuario.findOne({ where: { usu_email } });
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const passwordValida = await bcrypt.compare(usu_password, usuario.usu_password);

    if (!passwordValida) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: usuario.id, usu_email: usuario.usu_email },
      process.env.JWT_SECRET || 'secreto',
      { expiresIn: '15m' }
    );

    // Enviar el token por header
    res.setHeader('Authorization', `Bearer ${token}`);

    return res.status(200).json({ mensaje: 'Login exitoso' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
};

module.exports = {
  registerUser,
  login
};
