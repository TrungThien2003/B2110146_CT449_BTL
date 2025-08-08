const authMiddleware = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");

router.post("/create", productController.createProduct);
router.put("/update/:id", productController.updateProduct);
router.get("/details/:id", productController.getDetailsProduct);
router.get("/get-all", productController.getAllProduct);
module.exports = router;
