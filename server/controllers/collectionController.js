const Collection = require('../models/Collection');
const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');

// @desc    Get all collections
// @route   GET /api/collections
exports.getCollections = async (req, res) => {
  try {
    const { category } = req.query;
    const query = { isActive: true };
    if (category) query.category = category;

    const collections = await Collection.find(query).sort({ createdAt: -1 });

    // Get product count for each collection
    const collectionsWithCount = await Promise.all(
      collections.map(async (col) => {
        const count = await Product.countDocuments({ collection: col._id });
        return { ...col.toObject(), productCount: count };
      })
    );

    res.status(200).json({ success: true, data: collectionsWithCount });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get collection by slug with products
// @route   GET /api/collections/:slug
exports.getCollection = async (req, res) => {
  try {
    const collection = await Collection.findOne({ slug: req.params.slug });
    if (!collection) {
      return res.status(404).json({ success: false, message: 'Collection not found' });
    }

    const products = await Product.find({ collection: collection._id })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: collection, products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create collection
// @route   POST /api/collections
exports.createCollection = async (req, res) => {
  try {
    const collectionData = req.body;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'fashion-fit/collections' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      collectionData.image = result.secure_url;
    }

    const collection = await Collection.create(collectionData);
    res.status(201).json({ success: true, data: collection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update collection
// @route   PUT /api/collections/:id
exports.updateCollection = async (req, res) => {
  try {
    const collectionData = req.body;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'fashion-fit/collections' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      collectionData.image = result.secure_url;
    }

    const collection = await Collection.findByIdAndUpdate(
      req.params.id,
      collectionData,
      { new: true, runValidators: true }
    );

    if (!collection) {
      return res.status(404).json({ success: false, message: 'Collection not found' });
    }

    res.status(200).json({ success: true, data: collection });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete collection
// @route   DELETE /api/collections/:id
exports.deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findByIdAndDelete(req.params.id);
    if (!collection) {
      return res.status(404).json({ success: false, message: 'Collection not found' });
    }
    res.status(200).json({ success: true, message: 'Collection deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
