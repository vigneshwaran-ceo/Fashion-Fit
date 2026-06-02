const Offer = require('../models/Offer');
const cloudinary = require('../config/cloudinary');

// @desc    Get all offers (with optional type filter)
// @route   GET /api/offers
exports.getOffers = async (req, res) => {
  try {
    const { type } = req.query;
    const query = {};
    if (type) query.type = type;

    const offers = await Offer.find(query)
      .populate('applicableCollections', 'name slug')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get active offers
// @route   GET /api/offers/active
exports.getActiveOffers = async (req, res) => {
  try {
    const now = new Date();
    const offers = await Offer.find({
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
    })
      .populate('applicableCollections', 'name slug')
      .sort({ endDate: 1 });

    res.status(200).json({ success: true, data: offers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create offer
// @route   POST /api/offers
exports.createOffer = async (req, res) => {
  try {
    const offerData = req.body;

    if (typeof offerData.applicableProducts === 'string') {
      offerData.applicableProducts = JSON.parse(offerData.applicableProducts);
    }
    if (typeof offerData.applicableCollections === 'string') {
      offerData.applicableCollections = JSON.parse(offerData.applicableCollections);
    }

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'fashion-fit/offers' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      offerData.image = result.secure_url;
    }

    const offer = await Offer.create(offerData);
    res.status(201).json({ success: true, data: offer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update offer
// @route   PUT /api/offers/:id
exports.updateOffer = async (req, res) => {
  try {
    const offerData = req.body;

    if (typeof offerData.applicableProducts === 'string') {
      offerData.applicableProducts = JSON.parse(offerData.applicableProducts);
    }
    if (typeof offerData.applicableCollections === 'string') {
      offerData.applicableCollections = JSON.parse(offerData.applicableCollections);
    }

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'fashion-fit/offers' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      offerData.image = result.secure_url;
    }

    const offer = await Offer.findByIdAndUpdate(
      req.params.id,
      offerData,
      { new: true, runValidators: true }
    );

    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }

    res.status(200).json({ success: true, data: offer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete offer
// @route   DELETE /api/offers/:id
exports.deleteOffer = async (req, res) => {
  try {
    const offer = await Offer.findByIdAndDelete(req.params.id);
    if (!offer) {
      return res.status(404).json({ success: false, message: 'Offer not found' });
    }
    res.status(200).json({ success: true, message: 'Offer deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
