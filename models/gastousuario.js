'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class GastoUsuario extends Model {
    static associate(models) {
      GastoUsuario.hasOne(models.ValorGasto, { foreignKey: 'gau_id', as: 'valor_gasto' });
    }
  }
  GastoUsuario.init({
    usu_id: DataTypes.INTEGER,
    gau_periodicidad: DataTypes.INTEGER,
    gau_fechacreacion: DataTypes.DATE,
    cai_id: DataTypes.INTEGER, 
    gau_nombre: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'GastoUsuario',
  });
  return GastoUsuario;
};