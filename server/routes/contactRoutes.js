const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const {
  createContact,
  getContacts,
  markAsRead,
} = require('../controllers/contactController');

router.post('/', createContact);
router.get('/', protect, getContacts);
router.put('/:id/read', protect, markAsRead);

module.exports = router;
