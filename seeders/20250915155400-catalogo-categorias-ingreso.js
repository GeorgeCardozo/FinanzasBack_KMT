'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('CategoriaIngresos', [
      { cai_nombre: 'Fijo', createdAt: new Date(), updatedAt: new Date() },
      { cai_nombre: 'Variable', createdAt: new Date(), updatedAt: new Date() },
      { cai_nombre: 'Ocasional', createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('CategoriaIngresos', null, {});
  }
};