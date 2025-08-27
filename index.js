const express = require('express');
const app = express();
const rutas = require('./src/routes/usuarios');
const { sequelize } = require('./models');
const cors = require('cors');
const sufijosRoutes = require('./src/routes/sufijos');
const ingresosRoutes = require('./src/routes/ingresos');

require('dotenv').config();

app.use(cors({
  origin: '*', // tu frontend
  exposedHeaders: ['Authorization'] // 👈 aquí exponemos el header
}));

app.use(express.json());
app.use('/api', rutas);
app.use('/api/sufijos', sufijosRoutes);
app.use('/api/ingresos', ingresosRoutes);


// Prueba conexión Sequelize
sequelize.authenticate()
  .then(() => console.log('Base de datos conectada'))
  .catch(err => console.error('Error de conexión:', err));

// Servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
