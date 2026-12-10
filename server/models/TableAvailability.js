const mongoose = require("mongoose");

const tableAvailabilitySchema = new mongoose.Schema({
  date: {
    type: String,
    required: true,
  },
  tableSize: {
    type: Number,
    required: true,
  },
  availableCount: {
    type: Number,
    required: true,
  }
});

const TableAvailability = mongoose.model("TableAvailability", tableAvailabilitySchema);

module.exports = TableAvailability;
