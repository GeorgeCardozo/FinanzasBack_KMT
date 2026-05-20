'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('Categoria', 'id', 'cai_id');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('Categoria', 'cai_id', 'id');
  }
};
