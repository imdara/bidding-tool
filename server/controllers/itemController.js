const Item = require("../models/Item");

exports.list = async (req, res, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description, startingPrice, maxBidThreshold } = req.body;
    if (!name || startingPrice == null || maxBidThreshold == null) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (startingPrice > maxBidThreshold) {
      return res
        .status(400)
        .json({ error: "Starting price cannot exceed maximum threshold" });
    }
    const item = new Item({
      name,
      description,
      startingPrice,
      maxBidThreshold,
    });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};
