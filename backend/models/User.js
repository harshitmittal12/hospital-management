const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  email: {
    type: String,
    unique: true
  },

  password: {
    type: String,
    required: true
  },

  role: {
    type: String,
    enum: ["admin", "doctor", "staff", "patient"],
    default: "patient"
  },

  permissions: [String], // 🔥 your flag system

  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital"
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);