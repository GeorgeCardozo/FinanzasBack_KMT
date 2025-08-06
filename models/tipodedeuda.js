'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TipoDeDeuda extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  TipoDeDeuda.init({
    tdd_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TipoDeDeuda',
  });
  return TipoDeDeuda;
};