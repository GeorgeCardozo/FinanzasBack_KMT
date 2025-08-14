const { SufijoTelefono } = require('../../models');

const listarSufijos = async (req, res) => {
  try {
    const sufijos = await SufijoTelefono.findAll();
    res.json(sufijos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los sufijos' });
  }
};

module.exports = { listarSufijos };