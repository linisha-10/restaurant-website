const mongoose = require("mongoose");

const MenuItemSchemaV2 = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true }, 
  cuisine: { type: String },
  price: { type: Number, required: true },
  description: { type: String },
  tags: [String], 
  image: { type: String }, 
   rating: { type: Number },
});

module.exports = mongoose.model("MenuItemV2", MenuItemSchemaV2);

