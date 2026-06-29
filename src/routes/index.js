const express = require("express");
const router = express.Router();
const routesProducts = require("./products.router");
const routesCart = require("./carts.router")



router.use("/products", routesProducts);
router.use("/carts", routesCart);



module.exports= router;