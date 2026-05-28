const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');

router.get('/room/:roomId', commentController.getRoomComment);
router.post('/', commentController.addComment);
router.put('/:id', commentController.updateComment);
router.delete('/:id', commentController.deleteComment);

module.exports = router;