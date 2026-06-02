const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  getCollections,
  getCollection,
  createCollection,
  updateCollection,
  deleteCollection,
} = require('../controllers/collectionController');

router.get('/', getCollections);
router.get('/:slug', getCollection);
router.post('/', protect, upload.single('image'), createCollection);
router.put('/:id', protect, upload.single('image'), updateCollection);
router.delete('/:id', protect, deleteCollection);

module.exports = router;
