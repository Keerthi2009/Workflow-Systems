const express = require('express')
const router = express.Router()

const approvalController = require('../controllers/approval.controller')
const auth = require('../middleware/auth.middleware')

// Approve request
router.post(
  '/:requestId/approve',
  auth,
  approvalController.approveRequest
)

// Reject request
router.post(
  '/:requestId/reject',
  auth,
  approvalController.rejectRequest
)

// Pending approvals dashboard
router.get(
  '/pending',
  auth,
  approvalController.getPendingApprovals
)

module.exports = router
