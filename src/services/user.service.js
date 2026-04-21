const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');

const createUser = async (email, password, role, companyId) => {
  // 1. Check if email exists
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw new Error('Email is already in use.');
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3. Create user tied to the specific company
  const newUser = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      role,
      companyId
    },
    select: {
      // SECURITY BEST PRACTICE: 
      // We explicitly choose which fields to return. 
      // We NEVER return the hashed password to the frontend!
      id: true,
      email: true,
      role: true,
      companyId: true,
      createdAt: true
    }
  });

  return newUser;
};

module.exports = {
  createUser
};
