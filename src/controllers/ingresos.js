const { IngresoUsuario, ValorIngreso } = require('../../models');

const crearIngreso = async (req, res) => {
  try {
    const { usu_id, inu_periodicidad, tra_id, inu_nombre, vai_valor, vai_fecha, cuis_id } = req.body;

    if (!usu_id || !inu_nombre || !vai_valor) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    // Crea el ingreso
    const ingreso = await IngresoUsuario.create({
      usu_id,
      inu_periodicidad,
      inu_fechacreacion: new Date(),
      tra_id,
      inu_nombre
    });

    // Crea el valor asociado
    const valorIngreso = await ValorIngreso.create({
      vai_valor,
      inu_id: ingreso.id, 
      vai_fecha: vai_fecha || new Date(),
      cuis_id
    });

    res.status(201).json({ 
      message: 'Ingreso y valor guardados correctamente', 
      ingreso, 
      valorIngreso 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al guardar el ingreso y su valor' });
  }
};
const actualizarIngreso = async (req, res) => {
  try {
    const { id } = req.params;
    const { inu_periodicidad, tra_id, inu_nombre, vai_valor, vai_fecha, cuis_id } = req.body;

    const ingreso = await IngresoUsuario.findByPk(id);
    if (!ingreso) {
      return res.status(404).json({ error: 'Ingreso no encontrado' });
    }

    await ingreso.update({
      inu_periodicidad,
      tra_id,
      inu_nombre
    });

    // Busca el valor asociado
    let valorIngreso = await ValorIngreso.findOne({ where: { inu_id: id } });
    if (valorIngreso) {
      await valorIngreso.update({
        vai_valor,
        vai_fecha: vai_fecha || valorIngreso.vai_fecha,
        cuis_id
      });
    } else {
      valorIngreso = await ValorIngreso.create({
        vai_valor,
        inu_id: id,
        vai_fecha: vai_fecha || new Date(),
        cuis_id
      });
    }

    res.json({ 
      message: 'Ingreso y valor actualizados correctamente', 
      ingreso, 
      valorIngreso 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar el ingreso y su valor' });
  }
};

const eliminarIngreso = async (req, res) => {
  try {
    const { id } = req.params;
    const ingreso = await IngresoUsuario.findByPk(id);
    if (!ingreso) {
      return res.status(404).json({ error: 'Ingreso no encontrado' });
    }
    await ingreso.destroy();
    res.json({ message: 'Ingreso eliminado correctamente' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al eliminar el ingreso' });
  }
};
const listarIngresos = async (req, res) => {
  try {
    const { usu_id } = req.params;
    const ingresos = await IngresoUsuario.findAll({
      where: { usu_id },
      order: [['inu_fechacreacion', 'DESC']],
      include: [{
        model: ValorIngreso,
        as: 'valor_ingreso' 
      }]
    });
    res.json(ingresos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los ingresos' });
  }
};

module.exports = { crearIngreso, actualizarIngreso, eliminarIngreso, listarIngresos };