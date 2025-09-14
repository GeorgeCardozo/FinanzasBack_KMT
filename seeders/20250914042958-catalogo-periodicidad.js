'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Periodicidads', [
      { per_nombre: 'Diario', per_dias: 1, createdAt: new Date(), updatedAt: new Date() },
      { per_nombre: 'Semanal', per_dias: 7, createdAt: new Date(), updatedAt: new Date() },
      { per_nombre: 'Quincenal', per_dias: 15, createdAt: new Date(), updatedAt: new Date() },
      { per_nombre: 'Mensual', per_dias: 30, createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Periodicidads', null, {});
  }
};