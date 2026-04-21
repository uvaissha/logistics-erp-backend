const { PrismaClient } = require('@prisma/client');

// We create a single instance of PrismaClient to reuse across our app.
// This prevents us from exhausting database connections.
const prisma = new PrismaClient();

module.exports = prisma;
