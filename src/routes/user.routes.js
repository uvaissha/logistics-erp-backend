const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');

// Route: POST /api/users
// SECURITY SNAP-ON: You must be logged in, AND you must be an ADMIN.
router.post('/', verifyToken, authorizeRoles('ADMIN'), userController.createUser);

module.exports = router;
