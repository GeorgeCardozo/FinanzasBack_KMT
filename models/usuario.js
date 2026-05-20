'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Usuario extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  Usuario.init({
    usu_nombre: DataTypes.STRING,
    usu_apellido: DataTypes.STRING,
    usu_password: DataTypes.STRING,
    usu_email: DataTypes.STRING,
    usu_telefono: DataTypes.STRING,
    usu_telefonoSufijo: DataTypes.STRING,
    usu_fechacreacion: DataTypes.DATE,
    usu_fechaactualizacion: DataTypes.DATE,
    usu_fechaNacimiento: DataTypes.DATE,
    usu_imagen: DataTypes.STRING
  }, {
  sequelize,
  modelName: 'Usuario',
  tableName: 'usuarios', 
});
  return Usuario;
};