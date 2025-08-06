'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Meta extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Meta.init({
    usu_id: DataTypes.INTEGER,
    met_nombre: DataTypes.STRING,
    met_montoTotal: DataTypes.INTEGER,
    met_periodicidad: DataTypes.STRING,
    met_fechaInicio: DataTypes.STRING,
    met_fechaFinal: DataTypes.STRING,
    met_cuota: DataTypes.DATE,
    met_prioridad: DataTypes.DATE,
    met_estado: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'Meta',
  });
  return Meta;
};