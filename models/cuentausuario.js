'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class CuentaUsuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  CuentaUsuario.init({
    usu_id: DataTypes.INTEGER,
    cus_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'CuentaUsuario',
  });
  return CuentaUsuario;
};