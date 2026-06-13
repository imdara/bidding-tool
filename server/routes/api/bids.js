const express = require("express");
const router = express.Router();
const controller = require("../../controllers/bidController");

router.post("/", controller.place);
router.get("/item/:itemId", controller.listForItem);

module.exports = router;
