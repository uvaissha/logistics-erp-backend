const invoiceService = require('../services/invoice.service');

const createInvoice = async (req, res) => {
  try {
    const { shipmentId, customerId, amount, currency } = req.body;
    
    // SaaS Security: Force companyId
    const companyId = req.user.companyId;

    if (!shipmentId || !customerId || !amount) {
      return res.status(400).json({ success: false, message: 'Shipment ID, Customer ID, and Amount are required.' });
    }

    const invoice = await invoiceService.createInvoice(shipmentId, customerId, amount, currency, companyId);
    
    res.status(201).json({ 
      success: true, 
      message: 'Invoice generated successfully', 
      data: invoice 
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getMyInvoices = async (req, res) => {
  try {
    // SaaS Security: The customer doesn't send their ID, we securely extract it from their JWT token!
    const customerId = req.user.id;
    const companyId = req.user.companyId;

    const invoices = await invoiceService.getCustomerInvoices(customerId, companyId);
    
    res.status(200).json({ 
      success: true, 
      data: invoices 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createInvoice,
  getMyInvoices
};
