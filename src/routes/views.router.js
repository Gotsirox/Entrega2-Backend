const express = require("express");
const router = express.Router();
const productsManager = require("../dao/ProductManager");
const productsmanager = new productsManager();

router.get("/", async (req, res) => {
    const products = await productsmanager.getProducts();
    res.render("home", { products });
});

router.get("/realtimeproducts", async (req, res) => {
    const products = await productsmanager.getProducts();
    res.render("realTimeProducts", { products });
});

module.exports = router;