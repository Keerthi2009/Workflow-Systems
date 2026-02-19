const {
  sequelize,
  Workflow,
  WorkflowStep,
  Request,
  RequestApproval
} = require('../models')

/**
 * SUBMIT REQUEST
 * Any authenticated user
 */
exports.submitRequest = async (req, res) => {
  const transaction = await sequelize.transaction()

  try {
    const { workflowId } = req.body
    const userId = req.user.id

    if (!workflowId) {
      return res.status(400).json({ message: 'workflowId is required' })
    }

    // 1️⃣ Fetch workflow steps
    const steps = await WorkflowStep.findAll({
      where: { workflowId },
      order: [['stepOrder', 'ASC']],
      transaction
    })

    if (steps.length === 0) {
      return res.status(400).json({ message: 'Workflow has no steps' })
    }

    // 2️⃣ Create request
    const request = await Request.create(
      {
        userId,
        workflowId,
        status: 'PENDING'
      },
      { transaction }
    )

    // 3️⃣ Create request approvals
    const approvals = steps.map((step, index) => ({
      requestId: request.id,
      stepOrder: step.stepOrder,
      role: step.role,
      status: index === 0 ? 'PENDING' : 'WAITING'
    }))

    await RequestApproval.bulkCreate(approvals, { transaction })

    // 4️⃣ Commit
    await transaction.commit()

    res.status(201).json({
      message: 'Request submitted successfully',
      requestId: request.id
    })
  } catch (error) {
    await transaction.rollback()
    res.status(500).json({ error: error.message })
  }
}

/**
 * GET MY REQUEST HISTORY
 */
exports.getMyRequests = async (req, res) => {
  try {
    const userId = req.user.id

    const requests = await Request.findAll({
      where: { userId },
      include: [
        {
          model: Workflow,
          attributes: ['id', 'name']
        },
        {
          model: RequestApproval,
          attributes: ['stepOrder', 'role', 'status'],
          order: [['stepOrder', 'ASC']]
        }
      ],
      order: [['createdAt', 'DESC']]
    })

    res.json(requests)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}
