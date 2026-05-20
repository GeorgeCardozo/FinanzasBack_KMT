const { GastoUsuario, ValorGasto } = require('../../models');

const crearGasto = async (req, res) => {
  try {
    const { usu_id, gau_periodicidad, cai_id, gau_nombre, vag_valor, vag_fecha } = req.body;

    if (!usu_id || !gau_nombre || vag_valor === undefined || !cai_id) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (usu_id, gau_nombre, vag_valor, cai_id)' });
    }

    const gasto = await GastoUsuario.create({
      usu_id,
      gau_periodicidad: gau_periodicidad || 30, // por defecto mensual (30 días)
      gau_fechacreacion: new Date(),
      cai_id,
      gau_nombre
    });

    const valorGasto = await ValorGasto.create({
      vag_valor: parseFloat(vag_valor),
      gau_id: gasto.id,
      vag_fecha: vag_fecha || new Date()
    });

    res.status(201).json({
      message: 'Gasto registrado correctamente',
      gasto,
      valorGasto
    });
  } catch (error) {
    console.error('Error al crear gasto:', error);
    res.status(500).json({ error: 'Error al registrar el gasto y su valor' });
  }
};

const actualizarGasto = async (req, res) => {
  try {
    const { id } = req.params;
    const { gau_periodicidad, cai_id, gau_nombre, vag_valor, vag_fecha } = req.body;

    const gasto = await GastoUsuario.findByPk(id);
    if (!gasto) {
      return res.status(404).json({ error: 'Gasto no encontrado' });
    }

    await gasto.update({
      gau_periodicidad: gau_periodicidad !== undefined ? gau_periodicidad : gasto.gau_periodicidad,
      cai_id: cai_id || gasto.cai_id,
      gau_nombre: gau_nombre || gasto.gau_nombre
    });

    let valorGasto = await ValorGasto.findOne({ where: { gau_id: id } });
    if (valorGasto) {
      await valorGasto.update({
        vag_valor: vag_valor !== undefined ? parseFloat(vag_valor) : valorGasto.vag_valor,
        vag_fecha: vag_fecha || valorGasto.vag_fecha
      });
    } else if (vag_valor !== undefined) {
      valorGasto = await ValorGasto.create({
        vag_valor: parseFloat(vag_valor),
        gau_id: id,
        vag_fecha: vag_fecha || new Date()
      });
    }

    res.json({
      message: 'Gasto actualizado correctamente',
      gasto,
      valorGasto
    });
  } catch (error) {
    console.error('Error al actualizar gasto:', error);
    res.status(500).json({ error: 'Error al actualizar el gasto y su valor' });
  }
};

const eliminarGasto = async (req, res) => {
  try {
    const { id } = req.params;

    const gasto = await GastoUsuario.findByPk(id);
    if (!gasto) {
      return res.status(404).json({ error: 'Gasto no encontrado' });
    }

    // Eliminamos primero el valor asociado para evitar problemas de FK si no hay CASCADE directo
    await ValorGasto.destroy({ where: { gau_id: id } });
    await gasto.destroy();

    res.json({ message: 'Gasto eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar gasto:', error);
    res.status(500).json({ error: 'Error al eliminar el gasto' });
  }
};

const listarGastos = async (req, res) => {
  try {
    const { usu_id } = req.params;

    const gastos = await GastoUsuario.findAll({
      where: { usu_id },
      order: [['gau_fechacreacion', 'DESC']],
      include: [{
        model: ValorGasto,
        as: 'valor_gasto'
      }]
    });

    res.json(gastos);
  } catch (error) {
    console.error('Error al listar gastos:', error);
    res.status(500).json({ error: 'Error al obtener los gastos' });
  }
};

const obtenerHistorialGasto = async (req, res) => {
  try {
    const { gau_id } = req.params;
    const historial = await ValorGasto.findAll({
      where: { gau_id },
      order: [['vag_fecha', 'DESC']]
    });

    // Calculate stats
    let total = 0;
    let totalAnual = 0;
    const currentYear = new Date().getFullYear();
    const monthsWithData = new Set();

    historial.forEach(item => {
      const val = parseFloat(item.vag_valor) || 0;
      total += val;

      const date = new Date(item.vag_fecha);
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
    res.status(500).json({ error: 'Error al obtener el historial del gasto' });
  }
};

const agregarValorHistorialGasto = async (req, res) => {
  try {
    const { gau_id, vag_valor, vag_fecha } = req.body;

    if (!gau_id || vag_valor === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }

    const nuevoValor = await ValorGasto.create({
      vag_valor: parseFloat(vag_valor),
      gau_id,
      vag_fecha: vag_fecha || new Date()
    });

    res.status(201).json({
      message: 'Valor agregado al historial con éxito',
      nuevoValor
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al agregar el valor al historial del gasto' });
  }
};

module.exports = {
  crearGasto,
  actualizarGasto,
  eliminarGasto,
  listarGastos,
  obtenerHistorialGasto,
  agregarValorHistorialGasto
};
