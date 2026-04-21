// MOCK NOTIFICATION SERVICE
// In a real startup, you will plug in Twilio (for WhatsApp) or SendGrid (for Email) here.

const sendEmail = async (toEmail, subject, message) => {
  console.log(`\n[EMAIL MOCK] 📧 Sending email to: ${toEmail}`);
  console.log(`Subject: ${subject}`);
  console.log(`Message: ${message}\n`);
  
  // TODO: Add SendGrid or Nodemailer logic here later
  return true;
};

const sendWhatsApp = async (phoneNumber, message) => {
  console.log(`\n[WHATSAPP MOCK] 📱 Sending WhatsApp to: ${phoneNumber}`);
  console.log(`Message: ${message}\n`);
  
  // TODO: Add Twilio logic here later
  return true;
};

const notifyStatusUpdate = async (customer, shipment) => {
  // A clean, flexible function that decides how to contact the user
  const subject = `Update on your Shipment: ${shipment.trackingNumber}`;
  const message = `Good news! Your shipment status has been updated to: ${shipment.status}. Log into your portal to view the full timeline.`;

  // For our MVP, we simulate an email. 
  // If we added a 'phoneNumber' field to the User model, we could easily add WhatsApp here!
  await sendEmail(customer.email, subject, message);
};

module.exports = {
  sendEmail,
  sendWhatsApp,
  notifyStatusUpdate
};
