const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Starting to seed database...');

  // 1. Create a Test Company
  const company = await prisma.company.create({
    data: { name: 'Global Freight Forwarders' }
  });
  console.log('✅ Created Company:', company.id);

  // 2. Create an Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@globalfreight.com',
      password: adminPassword,
      role: 'ADMIN',
      companyId: company.id
    }
  });
  console.log('✅ Created Admin User:', admin.email, '(Password: admin123)');

  // 3. Create a Customer User
  const customerPassword = await bcrypt.hash('customer123', 10);
  const customer = await prisma.user.create({
    data: {
      email: 'customer@apple.com',
      password: customerPassword,
      role: 'CUSTOMER',
      companyId: company.id
    }
  });
  console.log('✅ Created Customer User:', customer.email, '(Password: customer123)');

  console.log('Seeding complete! You are ready to test.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
