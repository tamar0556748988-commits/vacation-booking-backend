const commentService = require('../services/commentService');

const getRoomComment = async (req, res) => {
  try {
    const comments = await commentService.getRoomComments(req.params.roomId);

    const formatted = comments.map(c => ({
      _id: c._id,
      name: c.user?.name || 'Guest',
      initials: (c.user?.name || 'Guest')
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      rating: c.rating,
      text: c.text,
      date: new Date(c.createdAt).toLocaleString('en-US', {
        month: 'long',
        year: 'numeric'
      }),
      ownedByCurrentUser: false  // נקבע בצד הקליינט לפי currentUserId
    }));

    res.status(200).json(formatted);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addComment = async (req, res) => {
  try {
    const { roomId, userId, text, rating } = req.body;

    if (!roomId || !userId || !text || !rating) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const saved = await commentService.addComment({
      room: roomId,
      user: userId,
      text,
      rating
    });

    res.status(201).json({
      _id: saved._id,
      userId: saved.user?._id,
      name: saved.user?.name || 'Guest',
      initials: (saved.user?.name || 'Guest')
        .split(' ')
        .map(w => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2),
      rating: saved.rating,
      text: saved.text,
      date: new Date(saved.createdAt).toLocaleString('en-US', {
        month: 'long',
        year: 'numeric'
      }),
      ownedByCurrentUser: true
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateComment = async (req, res) => {
  try {
    const { text, rating } = req.body;
    const updated = await commentService.updateComment(req.params.id, text, rating);
    if (!updated) return res.status(404).json({ message: 'Comment not found' });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteComment = async (req, res) => {
  try {
    const deleted = await commentService.deleteComment(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Comment not found' });
    res.status(200).json({ message: 'Comment deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


module.exports = { getRoomComment, addComment, updateComment, deleteComment };