'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('IncumplimientoPagos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      inp_valor: {
        type: Sequelize.STRING
      },
      deu_id: {
        type: Sequelize.INTEGER
      },
      inp_fecha: {
        type: Sequelize.DATE
      },
      inp_ismora: {
        type: Sequelize.BOOLEAN
      },
      inp_pagada: {
        type: Sequelize.BOOLEAN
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
    await queryInterface.dropTable('IncumplimientoPagos');
  }
};