'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PrioridadPagoDeuda extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  PrioridadPagoDeuda.init({
    ppd_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'PrioridadPagoDeuda',
  });
  return PrioridadPagoDeuda;
};