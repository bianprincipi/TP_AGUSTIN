'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    let exists = true;
    try { await queryInterface.describeTable('Productos'); } catch { exists = false; }
    if (!exists) {
      await queryInterface.createTable('Productos', {
        id: { allowNull:false, autoIncrement:true, primaryKey:true, type: Sequelize.INTEGER },
        nombre: { type: Sequelize.STRING, allowNull:false },
        precio: { type: Sequelize.DECIMAL(10,2), allowNull:false, defaultValue: 0 },
        descripcion: { type: Sequelize.TEXT, allowNull:true },
        createdAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
        updatedAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
      });
    }
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Productos');
  }
};
