const Order = require('../models/Order');
const { sendOrderNotification, sendOrderConfirmation } = require('../utils/email');

// @desc    Place a new order
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create(req.body);

    // Try sending email notifications (don't fail if email isn't configured)
    try {
      await sendOrderNotification(order);
      await sendOrderConfirmation(order);
    } catch (emailError) {
      console.log('Email notification failed (email may not be configured):', emailError.message);
    }

    res.status(201).json({
      success: true,
      data: order,
      message: `Order placed successfully! Your order number is ${order.orderNumber}`,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all orders (admin)
// @route   GET /api/orders
exports.getOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;

    const total = await Order.countDocuments(query);
    const orders = await Order.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    res.status(200).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
