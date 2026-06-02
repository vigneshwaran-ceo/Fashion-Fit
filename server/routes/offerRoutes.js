const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  getOffers,
  getActiveOffers,
  createOffer,
  updateOffer,
  deleteOffer,
} = require('../controllers/offerController');

router.get('/', getOffers);
router.get('/active', getActiveOffers);
router.post('/', protect, upload.single('image'), createOffer);
router.put('/:id', protect, upload.single('image'), updateOffer);
router.delete('/:id', protect, deleteOffer);

module.exports = router;
