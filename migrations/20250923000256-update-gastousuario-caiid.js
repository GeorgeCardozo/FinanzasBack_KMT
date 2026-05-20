'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // Agrega el campo cai_id
    await queryInterface.addColumn('GastoUsuarios', 'cai_id', {
      type: Sequelize.INTEGER,
      allowNull: true, // Pon false si ya tienes datos para todos los registros
      references: {
        model: 'Categoria', // Nombre correcto de la tabla de categorías de gastos
        key: 'cai_id'
      }
    });

    // Si quieres eliminar tra_id (si existe)
    await queryInterface.removeColumn('GastoUsuarios', 'tra_id');
  },

  async down(queryInterface, Sequelize) {
    // Quita cai_id
    await queryInterface.removeColumn('GastoUsuarios', 'cai_id');
    // (Opcional) Vuelve a agregar tra_id si lo necesitas
    await queryInterface.addColumn('GastoUsuarios', 'tra_id', {
      type: Sequelize.INTEGER
    });
  }
};