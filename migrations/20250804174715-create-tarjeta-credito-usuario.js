'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('TarjetaCreditoUsuarios', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      usu_id: {
        type: Sequelize.INTEGER
      },
      tar_nombre: {
        type: Sequelize.STRING
      },
      tar_interes: {
        type: Sequelize.DATE
      },
      tar_seguros: {
        type: Sequelize.STRING
      },
      tar_mora: {
        type: Sequelize.STRING
      },
      tar_cuotaManejo: {
        type: Sequelize.STRING
      },
      tar_cupo: {
        type: Sequelize.DATE
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('TarjetaCreditoUsuarios');
  }
};