'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('IngresoUsuarios', 'cai_id', {
      type: Sequelize.INTEGER,
      allowNull: true,
      references: {
        model: 'CategoriaIngresos',
        key: 'cai_id' 
      }
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('IngresoUsuarios', 'cai_id');
  }
};