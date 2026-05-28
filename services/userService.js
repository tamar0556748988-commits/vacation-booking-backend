const User = require('../model/user');

const getAllUsers = async () => await User.find();
const getUserById = async (id) => await User.findById(id);
const getUserByEmail = async (email) => {
    const all = await User.find();
    console.log('Total users found:', all.length);
    console.log('All emails:', all.map(u => u.email));
    console.log('Collection name:', User.collection.name);  // ← חדש
    const user = await User.findOne({ email: email.toLowerCase().trim() });
    return user;
};

const addUser = async (userData) => {
    const newUser = new User(userData);
    return await newUser.save();
};

const updateUser = async (id, userData) => {
    return await User.findByIdAndUpdate(id, userData, { new: true });
};

const deleteUser = async (id) => await User.findByIdAndDelete(id);

module.exports = { getAllUsers, getUserById, addUser, updateUser, deleteUser, getUserByEmail };