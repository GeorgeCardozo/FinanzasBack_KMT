const { IngresoUsuario, ValorIngreso, GastoUsuario, ValorGasto, DeudaUsuario, ValorDeuda } = require('../../models');

const obtenerResumenFinanciero = async (req, res) => {
  try {
    const { usu_id } = req.params;

    if (!usu_id) {
      return res.status(400).json({ error: 'Falta el id de usuario (usu_id)' });
    }

    // 1. Obtener ingresos del usuario con su último valor
    const ingresos = await IngresoUsuario.findAll({
      where: { usu_id },
      include: [{
        model: ValorIngreso,
        as: 'valor_ingreso'
      }]
    });

    let totalIngresosMensuales = 0;
    const detallesIngresos = ingresos.map(ing => {
      const valor = ing.valor_ingreso ? parseFloat(ing.valor_ingreso.vai_valor) : 0;
      const periodicidadDias = ing.inu_periodicidad || 30; // por defecto mensual si es nulo
      // Normalizar a mensual: valor * (30 / periodicidadDias)
      const valorMensual = valor * (30 / periodicidadDias);
      totalIngresosMensuales += valorMensual;

      return {
        id: ing.id,
        nombre: ing.inu_nombre,
        valorOriginal: valor,
        periodicidadDias,
        valorMensualEquivalente: Math.round(valorMensual * 100) / 100
      };
    });

    // 2. Obtener gastos del usuario con su último valor
    const gastos = await GastoUsuario.findAll({
      where: { usu_id },
      include: [{
        model: ValorGasto,
        as: 'valor_gasto'
      }]
    });

    let totalGastosMensuales = 0;
    const detallesGastos = gastos.map(g => {
      const valor = g.valor_gasto ? parseFloat(g.valor_gasto.vag_valor) : 0;
      const periodicidadDias = g.gau_periodicidad || 30;
      // Normalizar a mensual: valor * (30 / periodicidadDias)
      const valorMensual = valor * (30 / periodicidadDias);
      totalGastosMensuales += valorMensual;

      return {
        id: g.id,
        nombre: g.gau_nombre,
        categoriaId: g.cai_id,
        valorOriginal: valor,
        periodicidadDias,
        valorMensualEquivalente: Math.round(valorMensual * 100) / 100
      };
    });

    // 3. Obtener deudas activas del usuario con su último valor
    const deudas = await DeudaUsuario.findAll({
      where: { usu_id, deu_estado: 1 }, // 1 = Activo
      include: [{
        model: ValorDeuda,
        as: 'valor_deuda'
      }]
    });

    let totalCuotasDeudasMensuales = 0;
    let totalSaldoDeudaPendiente = 0;

    const detallesDeudas = deudas.map(d => {
      const cuotaMensual = d.deu_cuota || 0;
      const saldoRestante = d.valor_deuda ? parseFloat(d.valor_deuda.vad_valor) : d.deu_montoTotal;

      totalCuotasDeudasMensuales += cuotaMensual;
      totalSaldoDeudaPendiente += saldoRestante;

      return {
        id: d.id,
        nombre: d.deu_nombre,
        montoTotal: d.deu_montoTotal,
        cuotaMensual,
        saldoRestante,
        tasaInteres: d.deu_tasainteres,
        mora: d.deu_mora
      };
    });

    // 4. Cálculos del Estudio Financiero
    const capacidadAhorro = totalIngresosMensuales - totalGastosMensuales - totalCuotasDeudasMensuales;
    
    // Ratio de Endeudamiento (Debt-to-Income Ratio - DTI)
    const ratioEndeudamiento = totalIngresosMensuales > 0 
      ? (totalCuotasDeudasMensuales / totalIngresosMensuales) * 100 
      : 0;

    // Diagnóstico de salud financiera
    let saludFinanciera = 'Excelente';
    let recomendaciones = 'Tus finanzas están bajo control. ¡Sigue así!';

    if (ratioEndeudamiento >= 40) {
      saludFinanciera = 'Crítica';
      recomendaciones = 'Tu nivel de endeudamiento es superior al 40% de tus ingresos mensuales. Es de alto riesgo. Evita adquirir nuevas deudas y prioriza pagar las de mayor tasa de interés.';
    } else if (ratioEndeudamiento >= 30) {
      saludFinanciera = 'Moderada';
      recomendaciones = 'Tu nivel de endeudamiento está en el límite aceptable (30% - 40%). Intenta reducir gastos variables para aumentar tu capacidad de ahorro.';
    } else if (totalIngresosMensuales === 0 && totalGastosMensuales > 0) {
      saludFinanciera = 'Sin ingresos';
      recomendaciones = 'No has registrado ingresos aún. Registra tus ingresos para hacer un análisis preciso.';
    } else if (capacidadAhorro < 0) {
      saludFinanciera = 'Déficit';
      recomendaciones = 'Tus gastos y cuotas de deuda superan tus ingresos mensuales. Necesitas recortar gastos no esenciales con urgencia.';
    }

    res.json({
      resumen: {
        totalIngresosMensuales: Math.round(totalIngresosMensuales * 100) / 100,
        totalGastosMensuales: Math.round(totalGastosMensuales * 100) / 100,
        totalCuotasDeudasMensuales: Math.round(totalCuotasDeudasMensuales * 100) / 100,
        totalSaldoDeudaPendiente: Math.round(totalSaldoDeudaPendiente * 100) / 100,
        capacidadAhorro: Math.round(capacidadAhorro * 100) / 100,
        ratioEndeudamiento: Math.round(ratioEndeudamiento * 100) / 100,
        saludFinanciera,
        recomendaciones
      },
      detalles: {
        ingresos: detallesIngresos,
        gastos: detallesGastos,
        deudas: detallesDeudas
      }
    });

  } catch (error) {
    console.error('Error al calcular resumen financiero:', error);
    res.status(500).json({ error: 'Error al calcular el estudio financiero' });
  }
};

module.exports = {
  obtenerResumenFinanciero
};
