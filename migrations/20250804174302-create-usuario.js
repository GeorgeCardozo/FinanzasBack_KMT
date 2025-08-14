'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('usuarios', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      usu_nombre: {
        type: Sequelize.STRING
      },
      usu_apellido: {
        type: Sequelize.STRING
      },
      usu_password: {
        type: Sequelize.STRING
      },
      usu_email: {
        type: Sequelize.STRING
      },
      usu_telefono: {
        type: Sequelize.STRING
      },
      usu_telefonoSufijo: {
        type: Sequelize.STRING
      },
      usu_fechacreacion: {
        type: Sequelize.DATE
      },
      usu_fechaactualizacion: {
        type: Sequelize.DATE
      },
      usu_fechaNacimiento: {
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
    await queryInterface.dropTable('Usuarios');
  }
};