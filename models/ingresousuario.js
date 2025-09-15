'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class IngresoUsuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      IngresoUsuario.hasOne(models.ValorIngreso, { foreignKey: 'inu_id', as: 'valor_ingreso' });
    }
  }
  IngresoUsuario.init({
    usu_id: DataTypes.INTEGER,
    inu_periodicidad: DataTypes.INTEGER,
    inu_fechacreacion: DataTypes.DATE,
    cai_id: DataTypes.INTEGER,
    inu_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'IngresoUsuario',
  });
  return IngresoUsuario;
};