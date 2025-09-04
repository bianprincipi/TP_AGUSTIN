'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    const t = await queryInterface.describeTable('Productos').catch(()=> ({}));
    if (!t.imagen) {
      await queryInterface.addColumn('Productos','imagen',{
        type: Sequelize.STRING(1024),
        allowNull: true,
      });
    }
  },
  async down(queryInterface, _Sequelize) {
    const t = await queryInterface.describeTable('Productos').catch(()=> ({}));
    if (t.imagen) {
      await queryInterface.removeColumn('Productos','imagen');
    }
  }
};
