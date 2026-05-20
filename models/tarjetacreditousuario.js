'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class TarjetaCreditoUsuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  TarjetaCreditoUsuario.init({
    usu_id: DataTypes.INTEGER,
    tar_nombre: DataTypes.STRING,
    tar_interes: DataTypes.STRING,
    tar_seguros: DataTypes.STRING,
    tar_mora: DataTypes.STRING,
    tar_cuotaManejo: DataTypes.STRING,
    tar_cupo: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'TarjetaCreditoUsuario',
  });
  return TarjetaCreditoUsuario;
};