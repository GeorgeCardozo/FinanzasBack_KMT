// controllers/usuario.js
const { Usuario, Otp} = require('../../models');
const { Op } = require('sequelize');
const nodemailer = require('nodemailer');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { types } = require('pg');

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
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const existingUser = await Usuario.findOne({
      where: {
        [Op.or]: [
          { usu_email },
          { usu_telefono }
        ]
      }
    });

    if (existingUser) {
      return res.status(401).json({ 
        error: existingUser.usu_email === usu_email 
          ? 'El correo ya está registrado' 
          : 'El teléfono ya está registrado' ,
          type: existingUser.usu_email === usu_email ? 'email' : 'telefono'
      });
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

    return res.status(200).json({
      message: 'Usuario registrado correctamente',
      user: {
        id: newUser.id,
        usu_nombre: newUser.usu_nombre,
        usu_email: newUser.usu_email
      }
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Error al registrar el usuario' });
  }
};

const login = async (req, res) => {
  const { usu_email, usu_password } = req.body;

  try {
    // Buscar por el correo correcto
    const usuario = await Usuario.findOne({ where: { usu_email } });

    if (!usuario) {
      return res.status(401).json({ error: 'Usuario incorrecto o Contraseña incorrecta' });
    }

    const passwordValida = await bcrypt.compare(usu_password, usuario.usu_password);

    if (!passwordValida) {
      return res.status(401).json({ error: 'Usuario incorrecto o Contraseña incorrecta' });
    }

    const token = jwt.sign(
      { id: usuario.id, usu_email: usuario.usu_email },
      process.env.JWT_SECRET || 'secreto',
      { expiresIn: '15m' }
    );

    // Enviar el token por header
    res.setHeader('Authorization', `Bearer ${token}`);

    // Responder con los datos del usuario
    return res.status(200).json({
      mensaje: 'Login exitoso',
      usuario: {
        usu_id: usuario.id,
        usu_nombre: usuario.usu_nombre,
        usu_apellido: usuario.usu_apellido,
        usu_email: usuario.usu_email,
        usu_telefono: usuario.usu_telefono,
        usu_fechaNacimiento: usuario.usu_fechaNacimiento,
        usu_imagen: usuario.usu_imagen
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al iniciar sesión' });
  }
};

// const validarCorreo = async (req, res) => {
//   const { usu_email } = req.body;
//   try {
//     const usuario = await Usuario.findOne({ where: { usu_email } });
//     if (usuario) {
//       return res.status(200).json({ registrado: true, message: 'Correo registrado' });
//     } else {
//       return res.status(401).json({ registrado: false, error: 'Correo no registrado' });
//     }
//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ error: 'Error al validar el correo' });
//   }
// };
const enviarOTP = async (req, res) => {
  const { usu_email } = req.body;
  try {
    const usuario = await Usuario.findOne({ where: { usu_email } });
    if (!usuario) {
      return res.status(404).json({ error: 'Correo no registrado' });
    }

    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = new Date(Date.now() + 5 * 60 * 1000); // 5 minutos

    // Verifica si ya existe un OTP para ese correo
    const otpExistente = await Otp.findOne({ where: { usu_email } });

    if (otpExistente) {
      // Actualiza el OTP y la expiración
      await otpExistente.update({ otp: otpCode, expires });
    } else {
      // Crea un nuevo registro OTP
      await Otp.create({ usu_email, otp: otpCode, expires });
    }

    // Configura tu transporter de nodemailer
    const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

    await transporter.sendMail({
      from: 'Finanzas Personales notificacionesfianzasapp@gmail.com',
      to: usu_email,
      subject: 'Recuperación de contraseña',
      text: `Tu código OTP es: ${otpCode}`
    });

    res.json({ message: 'Código OTP enviado al correo' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al enviar OTP' });
  }
};
const verificarOTP = async (req, res) => {
  const { usu_email, otp } = req.body;
  try {
    const otpRecord = await Otp.findOne({ where: { usu_email, otp } });
    if (!otpRecord) {
      return res.status(400).json({ valido: false, error: 'OTP inválido' });
    }
    if (otpRecord.expires < new Date()) {
      return res.status(400).json({ valido: false, error: 'OTP expirado' });
    }

    // Extiende la expiración por otros 5 minutos
    const nuevaExpiracion = new Date(Date.now() + 5 * 60 * 1000);
    await otpRecord.update({ expires: nuevaExpiracion });

    return res.json({ valido: true, message: 'OTP válido. Expiración extendida por 5 minutos.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al verificar OTP' });
  }
};
const actualizarPasswordConOTP = async (req, res) => {
  const { usu_email, otp, nueva_password } = req.body;
  try {
    // Busca el OTP
    const otpRecord = await Otp.findOne({ where: { usu_email, otp } });
    if (!otpRecord) {
      return res.status(400).json({ error: 'OTP inválido' });
    }
    // Verifica expiración
    if (otpRecord.expires < new Date()) {
      return res.status(400).json({ error: 'OTP expirado' });
    }
    // Hashea la nueva contraseña
    const hashedPassword = await bcrypt.hash(nueva_password, 10);
    // Actualiza la contraseña del usuario
    await Usuario.update(
      { usu_password: hashedPassword, usu_fechaactualizacion: new Date() },
      { where: { usu_email } }
    );
    // Borra el OTP usado
    await otpRecord.destroy();
    res.json({ message: 'Contraseña actualizada correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar la contraseña' });
  }
};
const listarSufijos = async (req, res) => {
  try {
    const sufijos = await SufijoTelefono.findAll();
    res.json(sufijos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los sufijos' });
  }
};
const actualizarPerfilUsuario = async (req, res) => {
  try {
    const { usu_id, usu_nombre, usu_apellido, usu_telefono, usu_fechaNacimiento, usu_imagen } = req.body;

    if (!usu_id) {
      return res.status(400).json({ error: 'El ID de usuario es obligatorio' });
    }

    const usuario = await Usuario.findByPk(usu_id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    await usuario.update({
      usu_nombre: usu_nombre !== undefined ? usu_nombre : usuario.usu_nombre,
      usu_apellido: usu_apellido !== undefined ? usu_apellido : usuario.usu_apellido,
      usu_telefono: usu_telefono !== undefined ? usu_telefono : usuario.usu_telefono,
      usu_fechaNacimiento: usu_fechaNacimiento !== undefined ? usu_fechaNacimiento : usuario.usu_fechaNacimiento,
      usu_imagen: usu_imagen !== undefined ? usu_imagen : usuario.usu_imagen,
      usu_fechaactualizacion: new Date()
    });

    res.json({
      message: 'Perfil actualizado correctamente',
      usuario: {
        usu_id: usuario.id,
        usu_nombre: usuario.usu_nombre,
        usu_apellido: usuario.usu_apellido,
        usu_email: usuario.usu_email,
        usu_telefono: usuario.usu_telefono,
        usu_fechaNacimiento: usuario.usu_fechaNacimiento,
        usu_imagen: usuario.usu_imagen
      }
    });
  } catch (error) {
    console.error('Error al actualizar perfil de usuario:', error);
    res.status(500).json({ error: 'Error al actualizar el perfil de usuario' });
  }
};

const actualizarPasswordUsuario = async (req, res) => {
  try {
    const { usu_id, passwordActual, nuevaPassword } = req.body;

    if (!usu_id || !passwordActual || !nuevaPassword) {
      return res.status(400).json({ error: 'Todos los campos son obligatorios' });
    }

    const usuario = await Usuario.findByPk(usu_id);
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const passwordValida = await bcrypt.compare(passwordActual, usuario.usu_password);
    if (!passwordValida) {
      return res.status(401).json({ error: 'La contraseña actual es incorrecta' });
    }

    const hashedPassword = await bcrypt.hash(nuevaPassword, 10);
    await usuario.update({
      usu_password: hashedPassword,
      usu_fechaactualizacion: new Date()
    });

    res.json({ message: 'Contraseña actualizada correctamente' });
  } catch (error) {
    console.error('Error al cambiar contraseña de usuario:', error);
    res.status(500).json({ error: 'Error al actualizar la contraseña' });
  }
};

module.exports = {
  registerUser,
  login,
  verificarOTP,
  // validarCorreo,
  enviarOTP,
  actualizarPasswordConOTP,
  actualizarPerfilUsuario,
  actualizarPasswordUsuario
};
