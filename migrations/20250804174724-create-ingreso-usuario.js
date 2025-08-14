'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('IngresoUsuarios', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      usu_id: {
        type: Sequelize.INTEGER
      },
      inu_periodicidad: {
        type: Sequelize.INTEGER
      },
      inu_fechacreacion: {
        type: Sequelize.DATE
      },
      tra_id: {
        type: Sequelize.INTEGER
      },
      inu_nombre: {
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
    await queryInterface.dropTable('IngresoUsuarios');
  }
};