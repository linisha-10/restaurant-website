const express = require("express");
const router = express.Router();
const Menu = require("../models/MenuItemV2"); 
const upload = require("../middleware/upload");


// GET all dishes
router.get("/", async (req, res) => {
  try {
    const dishes = await Menu.find();
    res.json(dishes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// POST new dish
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, cuisine, category, tags, rating } = req.body;

    const newDish = new Menu({
      name,
      description,
      price,
      cuisine,
      category,
      tags: JSON.parse(tags),
      rating,
      image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : "",
    });

    const savedDish = await newDish.save();
    res.status(201).json(savedDish);
  } catch (err) {
    console.error("Error saving dish:", err);
    res.status(500).json({ message: "Error saving dish" });
  }
});

// PUT update dish
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, cuisine, category, tags, rating } = req.body;

    const updatedData = {
      name,
      description,
      price,
      cuisine,
      category,
      rating,
      tags: JSON.parse(tags || "[]"), 
    };

    if (req.file) {
      updatedData.image = `http://localhost:5000/uploads/${req.file.filename}`;
    }

    const updatedDish = await Menu.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
    });

    res.json(updatedDish);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ message: "Error updating dish" });
  }
});

// DELETE a dish
router.delete("/:id", async (req, res) => {
  try {
    await Menu.findByIdAndDelete(req.params.id);
    res.sendStatus(200);
  } catch (err) {
    res.status(500).json({ message: "Error deleting dish" });
  }
});

module.exports = router;
