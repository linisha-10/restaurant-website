const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  customerName: String,
  phone: String,
  address: String,
  datetime: String,
  paymentType: String,
  items: Array,
  total: Number,
  status: {
    type: String,
    default: "Pending",
  },
}, { timestamps: true }); 

module.exports = mongoose.model("Order", OrderSchema);
