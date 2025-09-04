'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const [rows] = await queryInterface.sequelize.query(
      "SELECT id FROM `Usuarios` WHERE email='admin@demo.com' LIMIT 1"
    );
    if (rows.length === 0) {
      const hash = await bcrypt.hash('admin123', 10);
      await queryInterface.bulkInsert('Usuarios', [{
        nombre: 'Admin',
        email: 'admin@demo.com',
        password: hash,
        rol: 'admin',
        createdAt: new Date(),
        updatedAt: new Date()
      }], {});
    }
  },
  async down(queryInterface) {
    await queryInterface.bulkDelete('Usuarios', { email: 'admin@demo.com' }, {});
  }
};
