'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ValorMeta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  ValorMeta.init({
    vam_valor: DataTypes.STRING,
    met_id: DataTypes.INTEGER,
    vam_fecha: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'ValorMeta',
  });
  return ValorMeta;
};