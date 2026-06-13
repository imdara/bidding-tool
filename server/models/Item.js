const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ItemSchema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    startingPrice: { type: Number, required: true, min: 0 },
    maxBidThreshold: { type: Number, required: true, min: 0 },
    currentBid: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ItemSchema.pre("save", function (next) {
  if (!this.currentBid || this.currentBid < this.startingPrice) {
    this.currentBid = this.startingPrice;
  }
  next();
});

module.exports = mongoose.model("Item", ItemSchema);
