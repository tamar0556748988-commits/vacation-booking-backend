const userService = require('../services/userService'); // או מה ששמך לקובץ ה-service

const getAllUsers = async (req, res) => {
    try {
        const users = await userService.getAllUsers();
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getUserById = async (req, res) => {
    try {
        const user = await userService.getUserById(req.params.id);
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const addUser = async (req, res) => {
    try {
        const userData = {
            fullName: req.body.fullName,
            email: req.body.email,
            password: req.body.password,
            phone: req.body.phone,
            role: req.body.role,
        };

        if (req.body.businessName) {
            userData.hostDetails = { businessName: req.body.businessName };
        }

        if (req.file) {
            userData.profileImage = req.file.filename;
        }

        const newUser = await userService.addUser(userData); // ← userService ולא addUser
        res.status(201).json(newUser);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateUser = async (req, res) => {
    try {
        const updated = await userService.updateUser(req.params.id, req.body);
        res.json(updated);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        await userService.deleteUser(req.params.id);
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
const loginUser = async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await userService.getUserByEmail(email);
      if (!user) return res.status(404).json({ message: 'Invalid email or password.' });
      if (user.password !== password) return res.status(401).json({ message: 'Invalid email or password.' });
      res.json(user);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  };

  module.exports = { getAllUsers, getUserById, addUser, updateUser, deleteUser, loginUser };