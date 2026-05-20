const { IngresoUsuario, ValorIngreso } = require('../../models');
const cron = require('node-cron');
const { Op } = require('sequelize');
const crearIngreso = async (req, res) => {
  try {
    const { usu_id, inu_periodicidad, cai_id, inu_nombre, vai_valor, vai_fecha, cuis_id } = req.body;

    if (!usu_id || !inu_nombre || !vai_valor || !cai_id) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const ingreso = await IngresoUsuario.create({
      usu_id,
      inu_periodicidad,
      inu_fechacreacion: new Date(),
      cai_id, 
      inu_nombre
    });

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
    const { inu_periodicidad, cai_id, inu_nombre, vai_valor, vai_fecha, cuis_id } = req.body;

    const ingreso = await IngresoUsuario.findByPk(id);
    if (!ingreso) {
      return res.status(404).json({ error: 'Ingreso no encontrado' });
    }

    await ingreso.update({
      inu_periodicidad,
      cai_id, 
      inu_nombre
    });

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
    // Delete associated value first to satisfy foreign key constraints
    await ValorIngreso.destroy({ where: { inu_id: id } });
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
// Tarea programada: se ejecuta cada día a las 00:01
cron.schedule('1 0 * * *', async () => {
  console.log('Ejecutando tarea diaria para generar ingresos automáticos...');

  try {
    // Busca todos los ingresos activos
    const ingresos = await IngresoUsuario.findAll();

    for (const ingreso of ingresos) {
      // Busca el último valor registrado para este ingreso
      const ultimoValor = await ValorIngreso.findOne({
        where: { inu_id: ingreso.id },
        order: [['vai_fecha', 'DESC']]
      });

      // Calcula la próxima fecha esperada según la periodicidad
      let proximaFecha = ultimoValor ? new Date(ultimoValor.vai_fecha) : new Date(ingreso.inu_fechacreacion);
      proximaFecha.setDate(proximaFecha.getDate() + ingreso.inu_periodicidad);

      // Si la próxima fecha es hoy o ya pasó, crea un nuevo valor
      const hoy = new Date();
      hoy.setHours(0,0,0,0);
      proximaFecha.setHours(0,0,0,0);

      if (proximaFecha <= hoy) {
        await ValorIngreso.create({
          vai_valor: ultimoValor ? ultimoValor.vai_valor : '0', // Puedes ajustar el valor según tu lógica
          inu_id: ingreso.id,
          vai_fecha: hoy,
          cuis_id: ultimoValor ? ultimoValor.cuis_id : null
        });
        console.log(`Ingreso automático generado para ingreso ID ${ingreso.id} en fecha ${hoy.toISOString().slice(0,10)}`);
      }
    }
  } catch (error) {
    console.error('Error en la tarea programada:', error);
  }
});

const obtenerHistorialIngreso = async (req, res) => {
  try {
    const { inu_id } = req.params;
    const historial = await ValorIngreso.findAll({
      where: { inu_id },
      order: [['vai_fecha', 'DESC']]
    });

    // Calculate stats
    let total = 0;
    let totalAnual = 0;
    const currentYear = new Date().getFullYear();
    const monthsWithData = new Set();

    historial.forEach(item => {
      const val = parseFloat(item.vai_valor) || 0;
      total += val;

      const date = new Date(item.vai_fecha);
      if (date.getFullYear() === currentYear) {
        totalAnual += val;
      }
      
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      monthsWithData.add(monthKey);
    });

    const numMonths = monthsWithData.size || 1;
    const promedioMensual = total / numMonths;

    res.json({
      historial,
      total,
      totalAnual,
      promedioMensual
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener el historial del ingreso' });
  }
};

const agregarValorHistorial = async (req, res) => {
  try {
    const { inu_id, vai_valor, vai_fecha, cuis_id } = req.body;

    if (!inu_id || !vai_valor) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const nuevoValor = await ValorIngreso.create({
      vai_valor,
      inu_id,
      vai_fecha: vai_fecha || new Date(),
      cuis_id
    });

    res.status(201).json({
      message: 'Valor agregado al historial con éxito',
      nuevoValor
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al agregar el valor al historial' });
  }
};

module.exports = {
  crearIngreso,
  actualizarIngreso,
  eliminarIngreso,
  listarIngresos,
  obtenerHistorialIngreso,
  agregarValorHistorial
};