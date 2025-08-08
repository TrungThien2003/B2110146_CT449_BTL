const express = require("express");
const router = express.Router();

const paymentController = require("../controllers/paymentController");

router.post("/zalo-payment", paymentController.zaloPayment);
router.post("/zalo-callback", paymentController.zaloCallback);
module.exports = router;
