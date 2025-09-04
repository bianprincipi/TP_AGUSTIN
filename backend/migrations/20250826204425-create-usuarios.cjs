'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    let exists = true;
    try { await queryInterface.describeTable('Usuarios'); } catch { exists = false; }
    if (!exists) {
      await queryInterface.createTable('Usuarios', {
        id: { allowNull:false, autoIncrement:true, primaryKey:true, type: Sequelize.INTEGER },
        nombre: { type: Sequelize.STRING, allowNull:false },
        email: { type: Sequelize.STRING, allowNull:false, unique:true },
        password: { type: Sequelize.STRING, allowNull:false },
        rol: { type: Sequelize.ENUM('admin','cliente','moderador'), allowNull:false, defaultValue:'cliente' },
        createdAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') },
        updatedAt: { allowNull:false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
      });
    }
  },
  async down(queryInterface) {
    await queryInterface.dropTable('Usuarios');
  }
};
