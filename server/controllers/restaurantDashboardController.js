// server/controllers/restaurantDashboardController.js
const Order = require('../models/OrderModel');

// @desc    Get all orders for the logged-in restaurant
// server/controllers/restaurantDashboardController.js
const getRestaurantOrders = async (req, res) => {
  try {
    const orders = await Order.find({ restaurant: req.account.restaurantId })
                              // Let's populate the customer's name and phone
                              .populate('customer', 'name phone') 
                              .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// @desc    Update an order's status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ msg: 'Order not found' });
    }

    // Security Check: Ensure the order belongs to the logged-in restaurant
    if (order.restaurant.toString() !== req.account.restaurantId) {
      return res.status(401).json({ msg: 'Not authorized to update this order' });
    }

    order.orderStatus = status;
    await order.save();
    
    // Return the updated order with customer info
    const updatedOrder = await Order.findById(req.params.id).populate('customer', 'name phone');
    res.json(updatedOrder);

  } catch (err) {
    res.status(500).send('Server Error');
  }
};

module.exports = { getRestaurantOrders, updateOrderStatus };