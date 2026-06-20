const User = require("../models/user.model");

// Create User
exports.add = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      message: "User added successfully.",
      data: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        password: user.password,
        created: user.created,
        updated: user.updated,
        id: user._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Users
exports.getAll = async (req, res) => {
  try {
    const users = await User.find();

    const formatted = users.map(user => ({
      firstname: user.firstname,
      lastname: user.lastname,
      email: user.email,
      password: user.password,
      created: user.created,
      updated: user.updated,
      id: user._id
    }));

    res.json({
      success: true,
      message: "Users list retrieved successfully.",
      data: formatted
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get User By ID
exports.getById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    res.json({
      success: true,
      message: "User retrieved successfully.",
      data: {
        firstname: user.firstname,
        lastname: user.lastname,
        email: user.email,
        password: user.password,
        created: user.created,
        updated: user.updated,
        id: user._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update User
exports.update = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "User updated successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete User
exports.delete = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "User deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};