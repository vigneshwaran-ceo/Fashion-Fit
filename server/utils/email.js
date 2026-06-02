const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }
  
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: process.env.EMAIL_PORT || 587,
    secure: false,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send order notification to shop owner
const sendOrderNotification = async (order) => {
  const transporter = createTransporter();
  if (!transporter) return;

  const itemsList = order.items
    .map(item => `- ${item.productName} (Size: ${item.size}, Qty: ${item.quantity}) — ₹${item.price}`)
    .join('\n');

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.SHOP_OWNER_EMAIL,
    subject: `🛍️ New Order #${order.orderNumber} - Fashion Fit`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B5CF6;">New Order Received!</h2>
        <p><strong>Order #:</strong> ${order.orderNumber}</p>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Email:</strong> ${order.email}</p>
        <p><strong>Mobile:</strong> ${order.mobile}</p>
        <p><strong>Address:</strong> ${order.address}</p>
        <hr />
        <h3>Order Items:</h3>
        <pre>${itemsList}</pre>
        <hr />
        <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
        ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ''}
      </div>
    `,
  });
};

// Send order confirmation to customer
const sendOrderConfirmation = async (order) => {
  const transporter = createTransporter();
  if (!transporter) return;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: order.email,
    subject: `✅ Order Confirmed #${order.orderNumber} - Fashion Fit`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B5CF6;">Thank You for Your Order!</h2>
        <p>Dear ${order.customerName},</p>
        <p>Your order has been received and is being processed.</p>
        <p><strong>Order Number:</strong> ${order.orderNumber}</p>
        <p><strong>Total Amount:</strong> ₹${order.totalAmount}</p>
        <p>We will contact you shortly to confirm the details.</p>
        <br />
        <p>Thank you for shopping with Fashion Fit!</p>
        <p style="color: #6B7280; font-size: 12px;">If you have any questions, please contact us at ${process.env.SHOP_OWNER_EMAIL}</p>
      </div>
    `,
  });
};

// Send contact notification to shop owner
const sendContactNotification = async (contact) => {
  const transporter = createTransporter();
  if (!transporter) return;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.SHOP_OWNER_EMAIL,
    subject: `📬 New Contact Message - ${contact.subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #8B5CF6;">New Contact Message</h2>
        <p><strong>From:</strong> ${contact.name}</p>
        <p><strong>Email:</strong> ${contact.email}</p>
        <p><strong>Phone:</strong> ${contact.phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${contact.subject}</p>
        <hr />
        <p>${contact.message}</p>
      </div>
    `,
  });
};

module.exports = {
  sendOrderNotification,
  sendOrderConfirmation,
  sendContactNotification,
};
