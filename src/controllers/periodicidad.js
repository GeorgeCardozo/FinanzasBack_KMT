
const { Periodicidad } = require('../../models');

const listarPeriodicidad = async (req, res) => {
  try {
    const periodicidades = await Periodicidad.findAll({
      attributes: ['id', 'per_nombre', 'per_dias'],
      order: [['per_dias', 'ASC']]
    });
    res.json(periodicidades);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el catálogo de periodicidad' });
  }
};

module.exports = { listarPeriodicidad };
