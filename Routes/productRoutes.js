const express = require("express");
const { createProduct, getAllProducts } = require("../controllers/productController");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router()

router.post("/", verifyToken, createProduct)
router.get("/", verifyToken, getAllProducts)


module.exports = router