const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipment.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');

// Route: POST /api/shipments
// We snap the security guards in the middle. Only ADMIN and OPS can pass.
router.post('/', verifyToken, authorizeRoles('ADMIN', 'OPS'), shipmentController.createShipment);

// Route: PATCH /api/shipments/:id/status
router.patch('/:id/status', verifyToken, authorizeRoles('ADMIN', 'OPS'), shipmentController.updateStatus);

// Route: GET /api/shipments/track/:trackingNumber
// Customers, Admins, and Ops can all track shipments!
router.get('/track/:trackingNumber', verifyToken, authorizeRoles('CUSTOMER', 'ADMIN', 'OPS'), shipmentController.trackShipment);

module.exports = router;
