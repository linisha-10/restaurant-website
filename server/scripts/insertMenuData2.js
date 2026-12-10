const mongoose = require("mongoose");
const dotenv = require("dotenv");
const MenuItemV2 = require("../models/MenuItemV2");
const menuData = require("./menuData2.json");

dotenv.config();

const insertMenuData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await MenuItemV2.deleteMany();
    await MenuItemV2.insertMany(menuData);
    console.log(" Menu data inserted successfully (V2)");
    process.exit();
  } catch (err) {
    console.error("Error inserting menu data:", err);
    process.exit(1);
  }
};

insertMenuData();
