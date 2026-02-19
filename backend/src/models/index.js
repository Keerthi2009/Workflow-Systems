const { DataTypes } = require('sequelize')
const sequelize = require('../config/db')

const User = require('./User')(sequelize, DataTypes)
const Workflow = require('./Workflow')(sequelize, DataTypes)
const WorkflowStep = require('./WorkflowStep')(sequelize, DataTypes)
const Request = require('./Request')(sequelize, DataTypes)
const RequestApproval = require('./RequestApproval')(sequelize, DataTypes)

/* Workflow */
Workflow.hasMany(WorkflowStep, {
  as: 'steps',
  foreignKey: { name: 'workflowId', type: DataTypes.UUID }
})
WorkflowStep.belongsTo(Workflow, {
  foreignKey: { name: 'workflowId', type: DataTypes.UUID }
})

/* Requests */
User.hasMany(Request, {
  foreignKey: { name: 'userId', type: DataTypes.UUID }
})
Request.belongsTo(User, {
  foreignKey: { name: 'userId', type: DataTypes.UUID }
})

Workflow.hasMany(Request, {
  foreignKey: { name: 'workflowId', type: DataTypes.UUID }
})
Request.belongsTo(Workflow, {
  foreignKey: { name: 'workflowId', type: DataTypes.UUID }
})

Request.hasMany(RequestApproval, {
  foreignKey: { name: 'requestId', type: DataTypes.UUID }
})
RequestApproval.belongsTo(Request, {
  foreignKey: { name: 'requestId', type: DataTypes.UUID }
})

module.exports = {
  sequelize,
  User,
  Workflow,
  WorkflowStep,
  Request,
  RequestApproval
}
