const {
  sequelize,
  Request,
  RequestApproval,
  Workflow, 
  User
} = require('../models')

/**
 * APPROVE REQUEST
 */
exports.approveRequest = async (req, res) => {
  const transaction = await sequelize.transaction()

  try {
    const { requestId } = req.params
    const { role } = req.user

    // 1️⃣ Find current pending approval
    const currentApproval = await RequestApproval.findOne({
      where: {
        requestId,
        status: 'PENDING'
      },
      transaction
    })

    if (!currentApproval) {
      return res.status(400).json({
        message: 'No pending approval found'
      })
    }

    // 2️⃣ Role validation
    if (currentApproval.role !== role) {
      return res.status(403).json({
        message: 'You are not authorized to approve this request'
      })
    }

    // 3️⃣ Approve current step
    currentApproval.status = 'APPROVED'
    await currentApproval.save({ transaction })

    // 4️⃣ Find next step
    const nextApproval = await RequestApproval.findOne({
      where: {
        requestId,
        stepOrder: currentApproval.stepOrder + 1
      },
      transaction
    })

    if (nextApproval) {
      nextApproval.status = 'PENDING'
      await nextApproval.save({ transaction })
    } else {
      // 5️⃣ No more steps → approve request
      await Request.update(
        { status: 'APPROVED' },
        { where: { id: requestId }, transaction }
      )
    }

    await transaction.commit()

    res.json({ message: 'Request approved successfully' })
  } catch (error) {
    await transaction.rollback()
    res.status(500).json({ error: error.message })
  }
}

/**
 * REJECT REQUEST
 */
exports.rejectRequest = async (req, res) => {
  const transaction = await sequelize.transaction()

  try {
    const { requestId } = req.params
    const { role } = req.user

    // 1️⃣ Find current pending approval
    const currentApproval = await RequestApproval.findOne({
      where: {
        requestId,
        status: 'PENDING'
      },
      transaction
    })

    if (!currentApproval) {
      return res.status(400).json({
        message: 'No pending approval found'
      })
    }

    // 2️⃣ Role validation
    if (currentApproval.role !== role) {
      return res.status(403).json({
        message: 'You are not authorized to reject this request'
      })
    }

    // 3️⃣ Reject current step
    currentApproval.status = 'REJECTED'
    await currentApproval.save({ transaction })

    // 4️⃣ Reject entire request
    await Request.update(
      { status: 'REJECTED' },
      { where: { id: requestId }, transaction }
    )

    await transaction.commit()

    res.json({ message: 'Request rejected successfully' })
  } catch (error) {
    await transaction.rollback()
    res.status(500).json({ error: error.message })
  }
}

/**
 * GET PENDING APPROVALS FOR CURRENT USER ROLE
 */
exports.getPendingApprovals = async (req, res) => {
  try {
    const { role } = req.user

    const approvals = await RequestApproval.findAll({
      where: {
        status: 'PENDING',
        role
      },
      include: [
        {
          model: Request,
          include: [
            {
              model: Workflow,
              attributes: ['id', 'name']
            },
            {
              model: User,
              attributes: ['id', 'name', 'email']
            }
          ]
        }
      ],
      order: [['createdAt', 'ASC']]
    })

    res.json(approvals)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}