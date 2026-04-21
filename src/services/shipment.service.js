const prisma = require('../utils/prisma');

const createShipment = async (shipmentData) => {
  // 1. Generate a tracking number if one wasn't provided
  const trackingNumber = shipmentData.trackingNumber || `TRK-${Date.now()}`;
  
  // 2. Use Prisma to save to the database
  const shipment = await prisma.shipment.create({
    data: {
      ...shipmentData,
      trackingNumber,
      // 3. SaaS Feature: Automatically add the first event to the timeline
      timeline: {
        create: {
          status: 'CREATED',
          description: 'Shipment record created in system'
        }
      }
    },
    include: {
      timeline: true // Return the new timeline in our result
    }
  });

  return shipment;
};

const updateShipmentStatus = async (shipmentId, newStatus, location, description) => {
  // We use Prisma's nested writes to update the main status AND add to the timeline securely
  const updatedShipment = await prisma.shipment.update({
    where: { id: shipmentId },
    data: {
      status: newStatus,
      timeline: {
        create: {
          status: newStatus,
          location: location || null,
          description: description || null
        }
      }
    },
    include: {
      customer: true, // We need the customer's email for the notification!
      timeline: {
        orderBy: { createdAt: 'desc' } // Return timeline with newest events first
      }
    }
  });

  // FIRE AND FORGET NOTIFICATION
  // We do NOT 'await' this. We don't want the Ops user to wait staring at a loading spinner 
  // while an email server takes 2 seconds to send an email. We send it in the background!
  const notificationService = require('./notification.service');
  notificationService.notifyStatusUpdate(updatedShipment.customer, updatedShipment)
    .catch(err => console.error('Notification failed:', err));

  return updatedShipment;
};

const getShipmentByTracking = async (trackingNumber, companyId) => {
  // We look up the shipment by tracking number AND companyId for security
  const shipment = await prisma.shipment.findFirst({
    where: { 
      trackingNumber: trackingNumber,
      companyId: companyId 
    },
    include: {
      // Return the full tracking timeline for the customer to see
      timeline: {
        orderBy: { createdAt: 'desc' }
      }
    }
  });

  if (!shipment) {
    throw new Error('Shipment not found');
  }

  return shipment;
};

module.exports = {
  createShipment,
  updateShipmentStatus,
  getShipmentByTracking
};
