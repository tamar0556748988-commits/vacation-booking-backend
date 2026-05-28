const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// נתיב בסיסי: /api/categories

router.get('/', categoryController.getAllCategories);
router.post('/', categoryController.addCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;