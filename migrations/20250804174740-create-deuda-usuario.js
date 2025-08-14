'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('DeudaUsuarios', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      usu_id: {
        type: Sequelize.INTEGER
      },
      deu_nombre: {
        type: Sequelize.STRING
      },
      tdd_id: {
        type: Sequelize.INTEGER
      },
      deu_montoTotal: {
        type: Sequelize.INTEGER
      },
      deu_cuota: {
        type: Sequelize.INTEGER
      },
      deu_tasainteres: {
        type: Sequelize.INTEGER
      },
      deu_fechainicio: {
        type: Sequelize.DATE
      },
      deu_fechafinal: {
        type: Sequelize.DATE
      },
      ppd_id: {
        type: Sequelize.INTEGER
      },
      deu_estado: {
        type: Sequelize.INTEGER
      },
      deu_mora: {
        type: Sequelize.BOOLEAN
      },
      deu_seguro: {
        type: Sequelize.INTEGER
      },
      deu_cuotademanejo: {
        type: Sequelize.INTEGER
      },
      deu_tipoTasaInteres: {
        type: Sequelize.STRING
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
    await queryInterface.dropTable('DeudaUsuarios');
  }
};