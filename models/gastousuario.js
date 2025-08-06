'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class GastoUsuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  GastoUsuario.init({
    usu_id: DataTypes.INTEGER,
    gau_periodicidad: DataTypes.INTEGER,
    gau_fechacreacion: DataTypes.DATE,
    tra_id: DataTypes.INTEGER,
    gau_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'GastoUsuario',
  });
  return GastoUsuario;
};