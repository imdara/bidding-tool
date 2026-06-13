require("dotenv").config();
const mongoose = require("mongoose");
const Item = require("./models/Item");

const mongoUri =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bidding-tool";
mongoose
  .connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    console.log("Connected to Mongo, seeding...");
    await Item.deleteMany({});
    const samples = [
      {
        name: "Vintage Clock",
        description: "Antique wall clock",
        startingPrice: 50,
        maxBidThreshold: 500,
      },
      {
        name: "Guitar",
        description: "Acoustic guitar in good shape",
        startingPrice: 100,
        maxBidThreshold: 1000,
      },
      {
        name: "Gaming Laptop",
        description: "Used but powerful",
        startingPrice: 500,
        maxBidThreshold: 3000,
      },
    ];
    for (const s of samples) {
      const it = new Item(s);
      await it.save();
      console.log("Created", it.name);
    }
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
