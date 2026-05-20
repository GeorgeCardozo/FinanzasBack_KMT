const { Categoria } = require('./models');

const categories = [
  { cai_nombre: 'Alimentación' },
  { cai_nombre: 'Vivienda' },
  { cai_nombre: 'Transporte' },
  { cai_nombre: 'Educación' },
  { cai_nombre: 'Salud' },
  { cai_nombre: 'Entretenimiento' },
  { cai_nombre: 'Tecnología' },
  { cai_nombre: 'Ropa y Calzado' },
  { cai_nombre: 'Servicios Financieros' },
  { cai_nombre: 'Otros' }
];

async function seed() {
  try {
    console.log('Iniciando inserción de categorías de gastos...');
    
    for (const cat of categories) {
      // Find or create to prevent duplicates if run multiple times
      const [record, created] = await Categoria.findOrCreate({
        where: { cai_nombre: cat.cai_nombre },
        defaults: cat
      });
      if (created) {
        console.log(`Creada categoría: ${cat.cai_nombre}`);
      } else {
        console.log(`Ya existía la categoría: ${cat.cai_nombre}`);
      }
    }
    
    console.log('Proceso de seeding finalizado con éxito.');
    process.exit(0);
  } catch (error) {
    console.error('Error al poblar las categorías de gastos:', error);
    process.exit(1);
  }
}

seed();
