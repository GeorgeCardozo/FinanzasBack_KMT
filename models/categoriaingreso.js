'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CategoriaIngreso extends Model {
    static associate(models) {
      // define association here si lo necesitas
    }
  }
  CategoriaIngreso.init({
    cai_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'CategoriaIngreso',
  });
  return CategoriaIngreso;
};