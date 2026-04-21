const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');

const registerCompany = async (companyName, adminEmail, adminPassword) => {
  // 1. Ensure the email isn't already taken by someone else in our SaaS
  const existingUser = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (existingUser) {
    throw new Error('This email is already registered.');
  }

  // 2. Hash the password securely so we never store raw text
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  // 3. SaaS Magic: Create the Company AND the Admin User in one atomic transaction!
  const newCompany = await prisma.company.create({
    data: {
      name: companyName,
      users: {
        create: {
          email: adminEmail,
          password: hashedPassword,
          role: 'ADMIN' // The first user for a company is always the Admin
        }
      }
    },
    include: {
      users: true // Return the newly created user data so we can see it
    }
  });

  return newCompany;
};

module.exports = {
  registerCompany
};
