'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ValorIngreso extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ValorIngreso.belongsTo(models.IngresoUsuario, { foreignKey: 'inu_id' });
    }
  }
  ValorIngreso.init({
    vai_valor: DataTypes.STRING,
    inu_id: DataTypes.INTEGER,
    vai_fecha: DataTypes.DATE,
    cuis_id: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ValorIngreso',
  });
  return ValorIngreso;
};