'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('CuentaUsuarios', [
      { usu_id: 1, cus_nombre: 'Cuenta de Ahorros', createdAt: new Date(), updatedAt: new Date() },
      { usu_id: 1, cus_nombre: 'Cuenta Corriente', createdAt: new Date(), updatedAt: new Date() },
      { usu_id: 1, cus_nombre: 'Cuenta Nómina', createdAt: new Date(), updatedAt: new Date() },
      { usu_id: 1, cus_nombre: 'Cuenta Digital', createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('CuentaUsuarios', null, {});
  }
};