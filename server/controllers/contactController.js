const Contact = require('../models/Contact');
const { sendContactNotification } = require('../utils/email');

// @desc    Submit contact inquiry
// @route   POST /api/contact
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create(req.body);

    try {
      await sendContactNotification(contact);
    } catch (emailError) {
      console.log('Contact notification email failed:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Your message has been sent successfully! We will get back to you soon.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all contact inquiries (admin)
// @route   GET /api/contact
exports.getContacts = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const total = await Contact.countDocuments();
    const contacts = await Contact.find()
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      data: contacts,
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

// @desc    Mark contact as read
// @route   PUT /api/contact/:id/read
exports.markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found' });
    }

    res.status(200).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
