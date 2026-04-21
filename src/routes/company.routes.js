const express = require('express');
const router = express.Router();
const companyController = require('../controllers/company.controller');

// Route: POST /api/companies/register
// This route is PUBLIC. No security guards here, because they don't have a token yet!
router.post('/register', companyController.register);

module.exports = router;
