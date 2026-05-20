'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ValorDeuda extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      ValorDeuda.belongsTo(models.DeudaUsuario, { foreignKey: 'deu_id' });
     }
  }
  ValorDeuda.init({
    vad_valor: DataTypes.STRING,
    deu_id: DataTypes.INTEGER,
    vad_fecha: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ValorDeuda',
  });
  return ValorDeuda;
};