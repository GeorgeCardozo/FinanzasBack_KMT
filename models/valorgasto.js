'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ValorGasto extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ValorGasto.belongsTo(models.GastoUsuario, { foreignKey: 'gau_id' });
    }
  }
  ValorGasto.init({
    vag_valor: DataTypes.FLOAT,
    gau_id: DataTypes.INTEGER,
    vag_fecha: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ValorGasto',
  });
  return ValorGasto;
};