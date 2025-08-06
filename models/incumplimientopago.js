'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class IncumplimientoPago extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  IncumplimientoPago.init({
    inp_valor: DataTypes.STRING,
    deu_id: DataTypes.INTEGER,
    inp_fecha: DataTypes.DATE,
    inp_ismora: DataTypes.BOOLEAN,
    inp_pagada: DataTypes.BOOLEAN
  }, {
    sequelize,
    modelName: 'IncumplimientoPago',
  });
  return IncumplimientoPago;
};