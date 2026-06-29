const productsService = require("../services/products.service");
const { getIO } = require("../utils/socket");

const getProductById = async (req, res) => {
    try {
        const id = req.params;
        const product = await productsService.getProductById(id);
        if (!product) {
            return res.status(404).json({ status: false, message: "producto no encontrado." });
        }
        res.json({ status: true, data: product });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await productsService.getAllProducts();
        if (!products) {
            return res.status(404).json({ status: false, message: "productos no encontrados." });
        }
        res.json({ status: true, data: products });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

const createProduct = async (req, res) => {
    try {
        const productData = req.body;
        const newProduct = await productsService.addProduct(productData);
        const products = await productsService.getAllProducts();
        getIO().emit("products", products);
        res.status(201).json({ status: true, data: newProduct });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { pid } = req.params;
        const updatedData = req.body;
        const updatedProduct = await productsService.updateProduct(pid, updatedData);
        res.json({ status: true, data: updatedProduct });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { pid } = req.params;
        await productsService.deleteProduct(pid);
        const products = await productsService.getAllProducts();
        getIO().emit("products", products);
        res.json({ status: true, message: "Producto eliminado correctamente" });
    } catch (error) {
        res.status(500).json({ status: false, message: error.message });
    }
};

module.exports = {
    getProductById, getAllProducts, createProduct, updateProduct, deleteProduct,
};