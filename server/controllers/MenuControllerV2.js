const MenuItemV2 = require("../models/MenuItemV2");

exports.createMenuItem = async (req, res) => {
  try {
    const { name, description, price, tags, category, cuisine, image } = req.body;

    const newItem = new MenuItemV2({
      name,
      image,
      description,
      price,
      tags,
      cuisine,
    });

    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    console.error("Error creating menu item:", err);
    res.status(500).json({ error: "Failed to create menu item" });
  }
};
