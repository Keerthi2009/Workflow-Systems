const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');

router.get(
  '/dashboard',
  auth,
  role('ADMIN'),
  (req, res) => {
    res.json({ message: 'Welcome Admin' });
  }
);

module.exports = router;
