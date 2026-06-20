const Project = require("../models/project.model");

exports.add = async (req, res) => {
  try {
    const project = await Project.create(req.body);

    res.status(201).json({
      success: true,
      message: "Project added successfully.",
      data: {
        title: project.title,
        completion: project.completion,
        description: project.description,
        image: project.image,
        id: project._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getAll = async (req, res) => {
  try {
    const projects = await Project.find();

    const formatted = projects.map(project => ({
      title: project.title,
      completion: project.completion,
      description: project.description,
      image: project.image,
      id: project._id
    }));

    res.json({
      success: true,
      message: "Projects list retrieved successfully.",
      data: formatted
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    res.json({
      success: true,
      message: "Project retrieved successfully.",
      data: {
        title: project.title,
        completion: project.completion,
        description: project.description,
        image: project.image,
        id: project._id
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.update = async (req, res) => {
  try {
    await Project.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Project updated successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.delete = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Project deleted successfully."
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};