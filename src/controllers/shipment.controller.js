const shipmentService = require('../services/shipment.service');

const createShipment = async (req, res) => {
  try {
    // 1. Extract data from the incoming HTTP request
    const shipmentData = req.body;
    
    // SaaS SECURITY: Never trust the client to send the companyId!
    // We force it using the secure data from their JWT token.
    shipmentData.companyId = req.user.companyId;
    
    // 2. Pass the data to the Service layer (where the DB logic is)
    const newShipment = await shipmentService.createShipment(shipmentData);
    
    // 3. Send a successful response back to the client
    res.status(201).json({
      success: true,
      message: 'Shipment created successfully',
      data: newShipment
    });
  } catch (error) {
    // 4. Handle any errors (like missing required fields)
    console.error('Error creating shipment:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create shipment',
      error: error.message
    });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params; // Get shipment ID from the URL
    const { status, location, description } = req.body; // Get update details from the body

    const updatedShipment = await shipmentService.updateShipmentStatus(id, status, location, description);

    res.status(200).json({
      success: true,
      message: 'Shipment status updated successfully',
      data: updatedShipment
    });
  } catch (error) {
    console.error('Error updating shipment status:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update shipment status',
      error: error.message
    });
  }
};

const trackShipment = async (req, res) => {
  try {
    const { trackingNumber } = req.params;
    const companyId = req.user.companyId; // Got from the JWT token!

    const shipment = await shipmentService.getShipmentByTracking(trackingNumber, companyId);
    
    res.status(200).json({
      success: true,
      data: shipment
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createShipment,
  updateStatus,
  trackShipment
};
