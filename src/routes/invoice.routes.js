const express = require('express');
const router = express.Router();
const invoiceController = require('../controllers/invoice.controller');
const { verifyToken, authorizeRoles } = require('../middlewares/auth.middleware');

// Route: POST /api/invoices
// Only Operations staff and Admins can generate a bill!
router.post('/', verifyToken, authorizeRoles('ADMIN', 'OPS'), invoiceController.createInvoice);

// Route: GET /api/invoices/my-invoices
// Only Customers log in to view their own bills!
router.get('/my-invoices', verifyToken, authorizeRoles('CUSTOMER'), invoiceController.getMyInvoices);

module.exports = router;
