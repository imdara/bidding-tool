const Bid = require("../models/Bid");
const Item = require("../models/Item");
const socket = require("../socket");

exports.place = async (req, res, next) => {
  try {
    const { itemId, bidderName, amount } = req.body;
    if (!itemId || !bidderName || amount == null) {
      return res.status(400).json({ error: "Missing bid fields" });
    }
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ error: "Item not found" });

    const numericAmount = Number(amount);
    if (isNaN(numericAmount))
      return res.status(400).json({ error: "Invalid amount" });

    if (numericAmount <= item.currentBid) {
      return res
        .status(400)
        .json({ error: "Bid must be higher than current bid" });
    }
    if (numericAmount > item.maxBidThreshold) {
      return res
        .status(400)
        .json({ error: "Bid exceeds maximum bid threshold" });
    }

    // create bid and update item atomically-ish
    const bid = new Bid({ item: item._id, bidderName, amount: numericAmount });
    await bid.save();

    item.currentBid = numericAmount;
    await item.save();

    // emit socket event
    try {
      const io = socket.getIO();
      io.emit("newBid", {
        itemId: item._id.toString(),
        bidderName,
        amount: numericAmount,
      });
    } catch (e) {
      // socket may not be initialized in some environments
      console.warn("Socket emit failed", e.message);
    }

    res.status(201).json(bid);
  } catch (err) {
    next(err);
  }
};

exports.listForItem = async (req, res, next) => {
  try {
    const bids = await Bid.find({ item: req.params.itemId }).sort({
      createdAt: -1,
    });
    res.json(bids);
  } catch (err) {
    next(err);
  }
};
