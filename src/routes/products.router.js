const express = require("express");
const router = express.Router();
const {getProductById, getAllProducts, createProduct, updateProduct, deleteProduct} = require("../controllers/products.controller");

router.get("/", getAllProducts);
router.get("/:pid", getProductById);
router.post("/create", createProduct);
router.put("/update/:pid", updateProduct);
router.delete("/delete/:pid", deleteProduct);

module.exports = router;