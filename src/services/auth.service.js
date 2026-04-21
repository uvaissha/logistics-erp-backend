const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const login = async (email, password) => {
  // 1. Check if user exists
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new Error('Invalid email or password');

  // 2. Verify the hashed password
  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) throw new Error('Invalid email or password');

  // 3. Create the VIP Pass (JWT Token)
  // We embed the user's ID, Role, and Company ID securely inside the token
  const token = jwt.sign(
    { 
      id: user.id, 
      role: user.role, 
      companyId: user.companyId 
    },
    process.env.JWT_SECRET || 'supersecret',
    { expiresIn: '1d' } // Token expires in 1 day
  );

  return { 
    token, 
    user: { id: user.id, email: user.email, role: user.role, companyId: user.companyId } 
  };
};

module.exports = { login };
