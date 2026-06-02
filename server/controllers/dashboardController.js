const Product = require('../models/Product');
const Order = require('../models/Order');
const Offer = require('../models/Offer');
const Contact = require('../models/Contact');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalProducts, totalOrders, activeOffers, totalMessages, pendingOrders, recentOrders] = await Promise.all([
      Product.countDocuments(),
      Order.countDocuments(),
      Offer.countDocuments({
        isActive: true,
        startDate: { $lte: new Date() },
        endDate: { $gte: new Date() },
      }),
      Contact.countDocuments(),
      Order.countDocuments({ status: 'pending' }),
      Order.find().sort({ createdAt: -1 }).limit(5),
    ]);

    const unreadMessages = await Contact.countDocuments({ isRead: false });

    // Revenue calculation
    const orders = await Order.find({ status: { $ne: 'cancelled' } });
    const totalRevenue = orders.reduce((sum, order) => sum + (order.totalAmount || 0), 0);

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        totalOrders,
        activeOffers,
        totalMessages,
        unreadMessages,
        pendingOrders,
        totalRevenue,
        recentOrders,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
