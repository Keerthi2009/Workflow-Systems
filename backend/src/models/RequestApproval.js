module.exports = (sequelize, DataTypes) => {
  return sequelize.define('RequestApproval', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    stepOrder: DataTypes.INTEGER,
    status: DataTypes.STRING,
     role: DataTypes.STRING,
  })
}
