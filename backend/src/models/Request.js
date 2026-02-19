module.exports = (sequelize, DataTypes) => {
  return sequelize.define('Request', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    status: DataTypes.STRING
  })
}
