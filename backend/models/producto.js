'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Producto extends Model {
    static associate(models) {}
  }
  Producto.init({
    nombre: DataTypes.STRING,
    precio: DataTypes.DECIMAL,
    descripcion: DataTypes.TEXT,
    imagen: { type: DataTypes.STRING(1024), allowNull: true },
  }, {
    sequelize,
    modelName: 'Producto',
  });
  return Producto;
};