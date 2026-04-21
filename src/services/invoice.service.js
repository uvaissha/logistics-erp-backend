const prisma = require('../utils/prisma');

const createInvoice = async (shipmentId, customerId, amount, currency, companyId) => {
  // Generate a unique invoice number (In a real app, this might follow a sequence like INV-001, INV-002)
  const invoiceNo = `INV-${Date.now()}`;

  // Create the invoice
  const invoice = await prisma.invoice.create({
    data: {
      invoiceNo,
      amount,
      currency: currency || 'USD', // Default to USD if not provided
      shipmentId,
      customerId,
      companyId
    }
  });

  return invoice;
};

const getCustomerInvoices = async (customerId, companyId) => {
  // Find all invoices belonging to this specific customer within the specific company
  const invoices = await prisma.invoice.findMany({
    where: {
      customerId: customerId,
      companyId: companyId
    },
    include: {
      // Join the shipment table so the customer sees WHAT the invoice is for!
      shipment: {
        select: { 
          trackingNumber: true, 
          originPort: true, 
          destinationPort: true 
        }
      }
    },
    orderBy: { createdAt: 'desc' } // Newest first
  });

  return invoices;
};

module.exports = {
  createInvoice,
  getCustomerInvoices
};
