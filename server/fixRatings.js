require("dotenv").config(); 
const mongoose = require("mongoose");
const MenuItem = require("./models/MenuItemV2")

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const fixRatings = async () => {
  try {
    const items = await MenuItem.find({});

    for (let item of items) {
      if (typeof item.rating === "string") {
        const fixed = parseFloat(item.rating);
        if (!isNaN(fixed)) {
          item.rating = fixed;
          await item.save();
          console.log(` Updated: ${item.name} -> ${item.rating}`);
        }
      }
    }

    console.log(" All ratings converted to numbers.");
  } catch (err) {
    console.error(" Error fixing ratings:", err);
  } finally {
    mongoose.disconnect();
  }
};

fixRatings();
