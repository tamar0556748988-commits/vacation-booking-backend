const mongoose = require('mongoose');
const Comment = require('../model/comment');

const getRoomComments = async (roomId) => {
  return await Comment.find({ room: new mongoose.Types.ObjectId(roomId) })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
};

const addComment = async (commentData) => {
  const newComment = new Comment(commentData);
  const saved = await newComment.save();
  return await saved.populate('user', 'name');
};

const updateComment = async (id, text, rating) => {
  return await Comment.findByIdAndUpdate(
    id,
    { text, rating },
    { new: true }
  ).populate('user', 'name');
};

const deleteComment = async (id) => {
  return await Comment.findByIdAndDelete(id);
};

module.exports = { getRoomComments, addComment, updateComment, deleteComment };