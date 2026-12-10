const express = require("express");
const router = express.Router();
const Order = require("../models/Order"); 

// Save a new order 
router.post("/", async (req, res) => {
  try {
    const newOrder = new Order(req.body);
    await newOrder.save();
    res.status(201).json({ message: "Order saved successfully" });
  } catch (err) {
    console.error(" Error saving order:", err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });

    const enrichedOrders = orders.map(order => {
      const items = order.items || [];

      const totalPrice = items.reduce((sum, item) => {
        return sum + item.price * item.quantity;
      }, 0);

      let offer = 0;
      if (items.every(item => item.rating && item.rating >= 4.5)) {
        offer = 10;
      } else if (items.every(item => item.rating && item.rating >= 4)) {
        offer = 5;
      }

      const finalPrice = Math.round(totalPrice * (1 - offer / 100));

      return {
        ...order.toObject(),
        totalPrice,
        offer,
        finalPrice
      };
    });

    res.json(enrichedOrders);
  } catch (err) {
    console.error(" Error fetching orders:", err);
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});
router.patch("/:id/status", async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.status(200).json(updatedOrder);
  } catch (err) {
    console.error("Error updating status:", err);
    res.status(500).json({ error: "Server error while updating status" });
  }
});

router.get("/summary", async (req, res) => {
  try {
    const summary = await Order.aggregate([
      {
        $match: {
          datetime: { $exists: true, $ne: null }
        }
      },
      {
        $addFields: {
          createdAtDate: { $toDate: "$datetime" } 
        }
      },
      {
        $group: {
          _id: { $dayOfWeek: "$createdAtDate" }, 
          total: { $sum: 1 },
          uniqueCustomers: { $addToSet: "$phone" }
        }
      },
      {
        $project: {
          _id: 0,
          day: "$_id",
          total: 1,
          unique: { $size: "$uniqueCustomers" }
        }
      },
      {
        $sort: { day: 1 }
      }
    ]);

    const dayMap = {
      1: "Sun",
      2: "Mon",
      3: "Tue",
      4: "Wed",
      5: "Thu",
      6: "Fri",
      7: "Sat"
    };

    const formattedData = summary.map(item => ({
      name: dayMap[item.day],
      total: item.total,
      unique: item.unique
    }));

    console.log(" Final formattedData:", formattedData);
    res.json(formattedData);
  } catch (err) {
    console.error(" Summary fetch error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;