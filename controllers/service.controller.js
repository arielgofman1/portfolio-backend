const Service = require("../models/service.model");

// Create Service
exports.add = async (req, res) => {
  try {
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service added successfully.",
      data: {
        title: service.title,
        description: service.description,
        id: service._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get All Services
exports.getAll = async (req, res) => {
  try {
    const services = await Service.find();

    const formatted = services.map(service => ({
      title: service.title,
      description: service.description,
      id: service._id
    }));

    res.json({
      success: true,
      message: "Services list retrieved successfully.",
      data: formatted
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get Service By ID
exports.getById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    res.json({
      success: true,
      message: "Service retrieved successfully.",
      data: {
        title: service.title,
        description: service.description,
        id: service._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update Service
exports.update = async (req, res) => {
  try {
    await Service.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Service updated successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete Service
exports.delete = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Service deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};