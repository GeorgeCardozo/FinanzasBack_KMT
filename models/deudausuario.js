'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class DeudaUsuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      DeudaUsuario.hasOne(models.ValorDeuda, { foreignKey: 'deu_id', as: 'valor_deuda' });
      DeudaUsuario.hasMany(models.ValorDeuda, { foreignKey: 'deu_id', as: 'valores_deuda' });
    }
  }
  DeudaUsuario.init({
    usu_id: DataTypes.INTEGER,
    deu_nombre: DataTypes.STRING,
    tdd_id: DataTypes.INTEGER,
    deu_montoTotal: DataTypes.INTEGER,
    deu_cuota: DataTypes.INTEGER,
    deu_tasainteres: DataTypes.INTEGER,
    deu_fechainicio: DataTypes.DATE,
    deu_fechafinal: DataTypes.DATE,
    ppd_id: DataTypes.INTEGER,
    deu_estado: DataTypes.INTEGER,
    deu_mora: DataTypes.BOOLEAN,
    deu_seguro: DataTypes.INTEGER,
    deu_cuotademanejo: DataTypes.INTEGER,
    deu_tipoTasaInteres: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'DeudaUsuario',
  });
  return DeudaUsuario;
};