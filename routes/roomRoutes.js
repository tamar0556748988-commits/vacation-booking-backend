const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');

console.log('roomRoutes נטען!');

router.get('/search', roomController.searchRooms);

// ← שונה: במקום filter לפי categoryId, עכשיו לפי type ו-subCategory
router.get('/filter', roomController.getRoomsByTypeAndSubCategory);

router.get('/', roomController.getAllRooms);
router.get('/:id', roomController.getRoomById);
router.post('/', roomController.addRoom);
router.put('/:id', roomController.updateRoom);
router.delete('/:id', roomController.deleteRoom);

module.exports = router;