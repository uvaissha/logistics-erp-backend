const userService = require('../services/user.service');

const createUser = async (req, res) => {
  try {
    // The Admin provides these details
    const { email, password, role } = req.body;
    
    // SaaS SECURITY: The Admin does NOT provide the companyId!
    // We force the new user to belong to the Admin's company by grabbing it from the token.
    const companyId = req.user.companyId;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const newUser = await userService.createUser(email, password, role, companyId);

    res.status(201).json({
      success: true,
      message: `${role} user created successfully`,
      data: newUser
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

module.exports = {
  createUser
};
