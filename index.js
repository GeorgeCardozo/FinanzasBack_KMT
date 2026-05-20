const express = require('express');
const app = express();
const rutas = require('./src/routes/usuarios');
const { sequelize } = require('./models');
const cors = require('cors');
const sufijosRoutes = require('./src/routes/sufijos');
const ingresosRoutes = require('./src/routes/ingresos');
const periodicidadRoutes = require('./src/routes/periodicidad');
const gastosRoutes = require('./src/routes/gastos');
const deudasRoutes = require('./src/routes/deudas');
const resumenRoutes = require('./src/routes/resumen');

require('dotenv').config();

app.use(cors({
  origin: '*', // tu frontend
  exposedHeaders: ['Authorization'] // 👈 aquí exponemos el header
}));

app.use(express.json());
app.use('/api', rutas);
app.use('/api/sufijos', sufijosRoutes);
app.use('/api/ingresos', ingresosRoutes);
app.use('/api/periodicidad', periodicidadRoutes);
app.use('/api/gastos', gastosRoutes);
app.use('/api/deudas', deudasRoutes);
app.use('/api/resumen', resumenRoutes);

// Obtener categorías de ingresos
app.get('/api/categorias-ingreso', async (req, res) => {
  try {
    const { CategoriaIngreso } = require('./models');
    const categorias = await CategoriaIngreso.findAll();
    res.json(categorias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las categorías de ingresos' });
  }
});

// Obtener categorías de gastos
app.get('/api/categorias-gasto', async (req, res) => {
  try {
    const { Categoria } = require('./models');
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las categorías de gastos' });
  }
});

// Obtener prioridades de pago de deuda
app.get('/api/prioridades-deuda', async (req, res) => {
  try {
    const { PrioridadPagoDeuda } = require('./models');
    const prioridades = await PrioridadPagoDeuda.findAll();
    res.json(prioridades);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las prioridades de deuda' });
  }
});

// Obtener tipos de deuda
app.get('/api/tipos-deuda', async (req, res) => {
  try {
    const { TipoDeDeuda } = require('./models');
    const tipos = await TipoDeDeuda.findAll();
    res.json(tipos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener los tipos de deuda' });
  }
});


// Prueba conexión Sequelize
sequelize.authenticate()
  .then(() => console.log('Base de datos conectada'))
  .catch(err => console.error('Error de conexión:', err));

// Servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
