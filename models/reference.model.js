const mongoose = require("mongoose");

const ReferenceSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  email: String,
  company: String,
  position: String
});

module.exports = mongoose.model("Reference", ReferenceSchema);