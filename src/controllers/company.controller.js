const companyService = require('../services/company.service');

const register = async (req, res) => {
  try {
    const { companyName, adminEmail, adminPassword } = req.body;

    // Basic validation
    if (!companyName || !adminEmail || !adminPassword) {
      return res.status(400).json({ 
        success: false, 
        message: 'Company name, email, and password are required.' 
      });
    }

    const company = await companyService.registerCompany(companyName, adminEmail, adminPassword);

    res.status(201).json({
      success: true,
      message: 'Company registered successfully. You can now log in.',
      data: {
        companyId: company.id,
        companyName: company.name,
        adminEmail: company.users[0].email // Send back safe details only
      }
    });
  } catch (error) {
    res.status(400).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  register
};
