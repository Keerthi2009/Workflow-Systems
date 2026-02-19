const express = require('express')
const router = express.Router()

const requestController = require('../controllers/request.controller')
const auth = require('../middleware/auth.middleware')

// Submit request
router.post(
  '/',
  auth,
  requestController.submitRequest
)

// Get my request history
router.get(
  '/my',
  auth,
  requestController.getMyRequests
)

module.exports = router
