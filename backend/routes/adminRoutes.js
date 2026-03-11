const express = require('express');
const router = express.Router();
const { getBanners, createBanner, deleteBanner, getCategories, createCategory, deleteCategory } = require('../controllers/adminController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/banners', getBanners);
router.post('/banners', protect, adminOnly, createBanner);
router.delete('/banners/:id', protect, adminOnly, deleteBanner);

router.get('/categories', getCategories);
router.post('/categories', protect, adminOnly, createCategory);
router.delete('/categories/:id', protect, adminOnly, deleteCategory);

module.exports = router;
