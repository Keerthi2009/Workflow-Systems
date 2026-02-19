'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn(
      'RequestApprovals',
      'role',
      {
        type: Sequelize.STRING,
        allowNull: false
      }
    );
  },

  async down(queryInterface) {
    await queryInterface.removeColumn(
      'RequestApprovals',
      'role'
    );
  }
};
