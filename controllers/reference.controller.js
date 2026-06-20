const Reference = require("../models/reference.model");

// Create Reference
exports.add = async (req, res) => {
  try {
    const reference = await Reference.create(req.body);

    res.status(201).json({
      success: true,
      message: "Reference added successfully.",
      data: {
        firstname: reference.firstname,
        lastname: reference.lastname,
        email: reference.email,
        company: reference.company,
        position: reference.position,
        id: reference._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All References
exports.getAll = async (req, res) => {
  try {
    const references = await Reference.find();

    const formatted = references.map(reference => ({
      firstname: reference.firstname,
      lastname: reference.lastname,
      email: reference.email,
      company: reference.company,
      position: reference.position,
      id: reference._id
    }));

    res.json({
      success: true,
      message: "References list retrieved successfully.",
      data: formatted
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Reference By ID
exports.getById = async (req, res) => {
  try {
    const reference = await Reference.findById(req.params.id);

    res.json({
      success: true,
      message: "Reference retrieved successfully.",
      data: {
        firstname: reference.firstname,
        lastname: reference.lastname,
        email: reference.email,
        company: reference.company,
        position: reference.position,
        id: reference._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Reference
exports.update = async (req, res) => {
  try {
    await Reference.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Reference updated successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Reference
exports.delete = async (req, res) => {
  try {
    await Reference.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Reference deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};