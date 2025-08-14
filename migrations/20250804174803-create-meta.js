'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Meta', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      usu_id: {
        type: Sequelize.INTEGER
      },
      met_nombre: {
        type: Sequelize.STRING
      },
      met_montoTotal: {
        type: Sequelize.INTEGER
      },
      met_periodicidad: {
        type: Sequelize.STRING
      },
      met_fechaInicio: {
        type: Sequelize.STRING
      },
      met_fechaFinal: {
        type: Sequelize.STRING
      },
      met_cuota: {
        type: Sequelize.DATE
      },
      met_prioridad: {
        type: Sequelize.DATE
      },
      met_estado: {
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
    await queryInterface.dropTable('Meta');
  }
};