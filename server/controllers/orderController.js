// server/controllers/orderController.js
const Order = require('../models/OrderModel');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  const { restaurant, orderItems, deliveryAddress, totalAmount } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).json({ message: 'No order items' });
  }

  try {
    const order = new Order({
      customer: req.customer.id, 
      restaurant, 
      orderItems, 
      deliveryAddress, 
      totalAmount,
    });

    const createdOrder = await order.save();

    // --- SEND CONFIRMATION EMAIL ---
    try {
      const customerEmail = req.customer.email;
      const orderId = createdOrder._id;
      const orderDate = new Date(createdOrder.createdAt).toLocaleDateString();

      const emailHtml = `
        <h1>Thank you for your order!</h1>
        <p>Hi ${req.customer.name},</p>
        <p>Your order #${orderId} from FlavorFleet, placed on ${orderDate}, has been confirmed.</p>
        <p>Total Amount: <strong>$${totalAmount.toFixed(2)}</strong></p>
        <p>We'll notify you when it's on its way.</p>
      `;

      await sendEmail({
        to: customerEmail,
        subject: `FlavorFleet Order Confirmation - #${orderId}`,
        html: emailHtml,
      });

      console.log('Order confirmation email sent successfully.');
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
    }
    // --- END EMAIL LOGIC ---

    res.status(201).json(createdOrder);

  } catch (error) {
    console.error("Error creating order:", error);
    res.status(500).json({ message: 'Server Error' });
  }
};

const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({ customer: req.customer.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ message: 'Server Error' });
    }
}

module.exports = { addOrderItems, getMyOrders };