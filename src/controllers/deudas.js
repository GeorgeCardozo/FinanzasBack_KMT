const { DeudaUsuario, ValorDeuda, TarjetaCreditoUsuario } = require('../../models');

const crearDeuda = async (req, res) => {
  try {
    const {
      usu_id,
      deu_nombre,
      tdd_id,
      deu_montoTotal,
      deu_cuota,
      deu_tasainteres,
      deu_fechainicio,
      deu_fechafinal,
      ppd_id,
      deu_estado,
      deu_mora,
      deu_seguro,
      deu_cuotademanejo,
      deu_tipoTasaInteres,
      vad_valor, // saldo actual opcional, si no se envía se toma el monto total
      vad_fecha
    } = req.body;

    if (!usu_id || !deu_nombre || deu_montoTotal === undefined || deu_cuota === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (usu_id, deu_nombre, deu_montoTotal, deu_cuota)' });
    }

    const deuda = await DeudaUsuario.create({
      usu_id,
      deu_nombre,
      tdd_id,
      deu_montoTotal: parseInt(deu_montoTotal),
      deu_cuota: parseInt(deu_cuota),
      deu_tasainteres: deu_tasainteres ? parseFloat(deu_tasainteres) : null,
      deu_fechainicio: deu_fechainicio || new Date(),
      deu_fechafinal: deu_fechafinal || null,
      ppd_id,
      deu_estado: deu_estado || 1, // 1 = Activo
      deu_mora: deu_mora || false,
      deu_seguro: deu_seguro ? parseInt(deu_seguro) : null,
      deu_cuotademanejo: deu_cuotademanejo ? parseInt(deu_cuotademanejo) : null,
      deu_tipoTasaInteres
    });

    // Saldo inicial de la deuda: si no se especifica vad_valor, se asume que se debe todo el monto total
    const saldoInicial = vad_valor !== undefined ? vad_valor.toString() : deu_montoTotal.toString();

    const valorDeuda = await ValorDeuda.create({
      vad_valor: saldoInicial,
      deu_id: deuda.id,
      vad_fecha: vad_fecha || new Date()
    });

    res.status(201).json({
      message: 'Deuda registrada correctamente',
      deuda,
      valorDeuda
    });
  } catch (error) {
    console.error('Error al crear deuda:', error);
    res.status(500).json({ error: 'Error al registrar la deuda y su valor' });
  }
};

const actualizarDeuda = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      deu_nombre,
      tdd_id,
      deu_montoTotal,
      deu_cuota,
      deu_tasainteres,
      deu_fechainicio,
      deu_fechafinal,
      ppd_id,
      deu_estado,
      deu_mora,
      deu_seguro,
      deu_cuotademanejo,
      deu_tipoTasaInteres,
      vad_valor, // actualizar saldo restante
      vad_fecha
    } = req.body;

    const deuda = await DeudaUsuario.findByPk(id);
    if (!deuda) {
      return res.status(404).json({ error: 'Deuda no encontrada' });
    }

    await deuda.update({
      deu_nombre: deu_nombre || deuda.deu_nombre,
      tdd_id: tdd_id !== undefined ? tdd_id : deuda.tdd_id,
      deu_montoTotal: deu_montoTotal !== undefined ? parseInt(deu_montoTotal) : deuda.deu_montoTotal,
      deu_cuota: deu_cuota !== undefined ? parseInt(deu_cuota) : deuda.deu_cuota,
      deu_tasainteres: deu_tasainteres !== undefined ? parseFloat(deu_tasainteres) : deuda.deu_tasainteres,
      deu_fechainicio: deu_fechainicio || deuda.deu_fechainicio,
      deu_fechafinal: deu_fechafinal || deuda.deu_fechafinal,
      ppd_id: ppd_id !== undefined ? ppd_id : deuda.ppd_id,
      deu_estado: deu_estado !== undefined ? deu_estado : deuda.deu_estado,
      deu_mora: deu_mora !== undefined ? deu_mora : deuda.deu_mora,
      deu_seguro: deu_seguro !== undefined ? parseInt(deu_seguro) : deuda.deu_seguro,
      deu_cuotademanejo: deu_cuotademanejo !== undefined ? parseInt(deu_cuotademanejo) : deuda.deu_cuotademanejo,
      deu_tipoTasaInteres: deu_tipoTasaInteres || deuda.deu_tipoTasaInteres
    });

    let valorDeuda = await ValorDeuda.findOne({ where: { deu_id: id } });
    if (valorDeuda) {
      if (vad_valor !== undefined) {
        await valorDeuda.update({
          vad_valor: vad_valor.toString(),
          vad_fecha: vad_fecha || valorDeuda.vad_fecha
        });
      }
    } else if (vad_valor !== undefined) {
      valorDeuda = await ValorDeuda.create({
        vad_valor: vad_valor.toString(),
        deu_id: id,
        vad_fecha: vad_fecha || new Date()
      });
    }

    res.json({
      message: 'Deuda actualizada correctamente',
      deuda,
      valorDeuda
    });
  } catch (error) {
    console.error('Error al actualizar deuda:', error);
    res.status(500).json({ error: 'Error al actualizar la deuda y su valor' });
  }
};

const eliminarDeuda = async (req, res) => {
  try {
    const { id } = req.params;

    const deuda = await DeudaUsuario.findByPk(id);
    if (!deuda) {
      return res.status(404).json({ error: 'Deuda no encontrada' });
    }

    await ValorDeuda.destroy({ where: { deu_id: id } });
    await deuda.destroy();

    res.json({ message: 'Deuda eliminada correctamente' });
  } catch (error) {
    console.error('Error al eliminar deuda:', error);
    res.status(500).json({ error: 'Error al eliminar la deuda' });
  }
};

const listarDeudas = async (req, res) => {
  try {
    const { usu_id } = req.params;

    const deudas = await DeudaUsuario.findAll({
      where: { usu_id },
      order: [['deu_fechainicio', 'DESC']],
      include: [{
        model: ValorDeuda,
        as: 'valor_deuda'
      }]
    });

    res.json(deudas);
  } catch (error) {
    console.error('Error al listar deudas:', error);
    res.status(500).json({ error: 'Error al obtener las deudas' });
  }
};

const listarTarjetas = async (req, res) => {
  try {
    const { usu_id } = req.params;
    const tarjetas = await TarjetaCreditoUsuario.findAll({
      where: { usu_id },
      order: [['createdAt', 'DESC']]
    });
    res.json(tarjetas);
  } catch (error) {
    console.error('Error al listar tarjetas:', error);
    res.status(500).json({ error: 'Error al obtener las tarjetas' });
  }
};

const crearTarjeta = async (req, res) => {
  try {
    const {
      usu_id,
      tar_nombre,
      tar_interes,
      tar_seguros,
      tar_mora,
      tar_cuotaManejo,
      tar_cupo
    } = req.body;

    if (!usu_id || !tar_nombre) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (usu_id, tar_nombre)' });
    }

    const tarjeta = await TarjetaCreditoUsuario.create({
      usu_id,
      tar_nombre,
      tar_interes: tar_interes || null,
      tar_seguros: tar_seguros || null,
      tar_mora: tar_mora || null,
      tar_cuotaManejo: tar_cuotaManejo || null,
      tar_cupo: tar_cupo || null
    });

    res.status(201).json({
      message: 'Tarjeta registrada correctamente',
      tarjeta
    });
  } catch (error) {
    console.error('Error al crear tarjeta:', error);
    res.status(500).json({ error: 'Error al registrar la tarjeta' });
  }
};

const obtenerHistorialDeuda = async (req, res) => {
  try {
    const { deu_id } = req.params;
    const debt = await DeudaUsuario.findByPk(deu_id, {
      include: [{
        model: ValorDeuda,
        as: 'valores_deuda'
      }]
    });

    if (!debt) {
      return res.status(404).json({ error: 'Deuda no encontrada' });
    }

    // Sort values oldest to newest
    const history = (debt.valores_deuda || []).sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    // Oldest is the initial record (setup balance)
    // All newer records are payments made
    const payments = history.slice(1).map(item => ({
      id: item.id,
      vad_valor: parseFloat(item.vad_valor) || 0,
      vad_fecha: item.vad_fecha,
      createdAt: item.createdAt
    }));

    const totalPagado = payments.reduce((sum, p) => sum + p.vad_valor, 0);
    const totalDeuda = Math.max(0, debt.deu_montoTotal - totalPagado);

    let pagosFaltantes = 0;
    if (debt.deu_cuota && debt.deu_cuota > 0) {
      pagosFaltantes = Math.ceil(totalDeuda / debt.deu_cuota);
    }

    res.json({
      deuda: debt,
      historial: payments.reverse(), // Send newest payments first for the log list
      stats: {
        totalPagado,
        totalDeuda,
        pagosFaltantes
      }
    });
  } catch (error) {
    console.error('Error al obtener historial de deuda:', error);
    res.status(500).json({ error: 'Error al obtener el historial de la deuda' });
  }
};

const agregarValorHistorialDeuda = async (req, res) => {
  try {
    const { deu_id, vad_valor, vad_fecha } = req.body;

    if (!deu_id || vad_valor === undefined) {
      return res.status(400).json({ error: 'Faltan campos obligatorios (deu_id, vad_valor)' });
    }

    const debt = await DeudaUsuario.findByPk(deu_id, {
      include: [{
        model: ValorDeuda,
        as: 'valores_deuda'
      }]
    });

    if (!debt) {
      return res.status(404).json({ error: 'Deuda no encontrada' });
    }

    // Create a new record in ValorDeuda for this payment transaction
    const nuevoPago = await ValorDeuda.create({
      deu_id,
      vad_valor: vad_valor.toString(),
      vad_fecha: vad_fecha || new Date()
    });

    // Re-calculate the new remaining balance
    const history = (debt.valores_deuda || []).sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
    
    // Add the new payment to the calculations
    const allPayments = history.slice(1).map(item => parseFloat(item.vad_valor) || 0);
    allPayments.push(parseFloat(vad_valor) || 0);
    const totalPagado = allPayments.reduce((sum, p) => sum + p, 0);
    const newRemainingBalance = Math.max(0, debt.deu_montoTotal - totalPagado);

    // Update the oldest ValorDeuda record to hold the new remaining balance
    if (history.length > 0) {
      const oldestRecord = history[0];
      await oldestRecord.update({
        vad_valor: newRemainingBalance.toString()
      });
    }

    res.status(201).json({
      message: 'Pago registrado correctamente',
      pago: nuevoPago,
      nuevoSaldo: newRemainingBalance
    });
  } catch (error) {
    console.error('Error al agregar pago al historial:', error);
    res.status(500).json({ error: 'Error al registrar el pago en el historial' });
  }
};

module.exports = {
  crearDeuda,
  actualizarDeuda,
  eliminarDeuda,
  listarDeudas,
  listarTarjetas,
  crearTarjeta,
  obtenerHistorialDeuda,
  agregarValorHistorialDeuda
};
