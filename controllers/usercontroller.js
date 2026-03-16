// controllers/userController.js
const User=require('../models/user')
// Add a new user
const addUser = async (req, res) => {
  try {
    const { name, age } = req.body;

    if (!name || !age) {
      return res.status(400).json({ message: "Name and Age are required" });
    }

    const newUser = new User({ name, age }); // status defaults to Active
    await newUser.save();

    res.status(201).json({
      message: "User added successfully",
      user: newUser
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Edit/Update a user
const editUser = async (req, res) => {
  try {
    const { id } = req.params; // get user ID from URL
    const { name, age, status } = req.body;

    // Find user by ID and update
    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, age, status }, // fields to update
      { new: true, runValidators: true } // return updated doc and validate fields
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: "User updated successfully",
      user: updatedUser
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  addUser,
  getAllUsers,
  editUser
};