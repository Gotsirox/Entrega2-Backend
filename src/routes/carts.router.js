const express = require("express");
const router = express.Router();
const cartManager = require('../dao/CartManager')
const cartmanager = new cartManager();

router.get("/", async (req, res) => {
    try{
        const allCarts = await cartmanager.getCarts();
        if (allCarts.length === 0) {
            return res.status(404).json({ error: "No se encontraron productos" });
        }
        res.status(200).json(allCarts);
    } catch (error) {
        res.status(500).json({ error: "error al cargar los productos" });
    }
});

router.post("/create", async (req, res) => {
    const products = req.body;
    try {
        const newCart = await cartmanager.addCart(products);
        res.status(201).json(newCart);
    } catch (error) {
        res.status(500).json({ error: "error al crear el carrito" });
    }
});

router.get("/:cid", async (req, res) => {
    const { cid } = req.params;
    try {
        const productsCart = await cartmanager.getProductsCartByCartId(cid);
        res.status(200).json(productsCart);
    } catch (error) {
        res.status(500).json({ error: "error al cargar el carrito" });
    }
});

router.post("/:cid/product/:pid", async (req, res) => {
    const { cid, pid } = req.params;
    const quantity  = req.body;
    try {
        await cartmanager.addProductToCart(cid, [{id: pid, quantity: parseInt(quantity.quantity)}]);
        res.status(200).json({ message: "Producto agregado al carrito correctamente" });
    } catch (error) {
        res.status(500).json({ error: "error al agregar el producto al carrito" });
    }

});

module.exports = router;