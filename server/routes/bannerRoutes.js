const express = require('express');
const router = express.Router();
const bannerController = require('../controllers/bannerController');
const auth = require('../middleware/auth');

// Public route to get banners
router.get('/', bannerController.getBanners);

// Admin routes
router.post('/', auth, bannerController.addBanner);
router.delete('/:id', auth, bannerController.deleteBanner);

module.exports = router;
