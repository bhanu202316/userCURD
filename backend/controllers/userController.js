const User = require("../models/user");

const DUPLICATE_KEY_ERROR_CODE = 11000;


exports.createUser = async (req, res) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || !age) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res
        .status(400)
        .json({ message: "Please provide a valid email address" });
    }

    const user = await User.create({ name, email, age });
    res.status(201).json(user);
  } catch (error) {
    if (error?.code === DUPLICATE_KEY_ERROR_CODE && error?.keyPattern?.email) {
      return res
        .status(409)
        .json({ message: "Email already exists. Please use another email." });
    }

    res.status(500).json({ message: error.message });
  }
};

// READ
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch users" });
  }
};

// UPDATE
exports.updateUser = async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (error) {
    if (error?.code === DUPLICATE_KEY_ERROR_CODE && error?.keyPattern?.email) {
      return res
        .status(409)
        .json({ message: "Email already exists. Please use another email." });
    }

    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteUser = async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete user" });
  }
};
