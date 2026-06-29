const fs= require("fs").promises;
const path = require("path");
const {v4: uuidv4}= require("uuid");
const uuid = require("uuid");
const dataFilePath = path.join(__dirname,"../", "data", "products.json");


class ProductManager {
    constructor() {
        this.productsFile = path.join(dataFilePath);
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.productsFile, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            console.error("Error al leer archivo de productos: ", error);
            throw error;
        }
    }
    async getProductsById(id) {
        if (uuid.validate(id)) {
            try {
                const products = await this.getProducts();
                const productId = products.find(product => product.id === id);
                if(!productId) {
                    throw new Error(`Producto con id ${id} no encontrado`);
                }
                return productId;
            } catch (error) {
                console.error("Error al buscar producto por id: ", error);
                throw error;
            }
        } else {
            throw new Error("ID inválido. Debe ser un UUID válido.");
        }
        
    }
    async addProduct(product) {
        const { name, description, code, price, stock, category } = product;
        if (name && description && code && price && stock && category ) {
            try{
                const products = await this.getProducts();
                const newProduct = {
                    id: uuidv4(),
                    name: product.name,
                    description: product.description,
                    code: product.code,
                    price: product.price,
                    status: product.status,
                    stock: product.stock,
                    category: product.category,
                    thumbnails: product.thumbnails
                };
                products.push(newProduct);
                await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
                return newProduct;
            } catch (error) {
                console.error("Error al agregar producto: ", error);
                throw error;
            }
        } else {
            throw new Error("Faltan campos obligatorios para agregar el producto.");
        }
    }
    async updateProduct(id, updatedFields) {
        if (uuid.validate(id)) {
            try {
                const products = await this.getProducts();
                const productIndex = products.findIndex(product => product.id === id);
                if (productIndex === -1) {
                    throw new Error(`Producto con id ${id} no encontrado`);
                }
                const updatedProduct = {
                    ...products[productIndex],
                    ...updatedFields,}
                products[productIndex] = updatedProduct;
                await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
                return updatedProduct;
            } catch (error) {
                console.error("Error al actualizar producto: ", error);
                throw error;
            }
        } else {
            throw new Error("ID inválido. Debe ser un UUID válido.");
        }
    }
    async deleteProduct(id) {
        if (uuid.validate(id)) {
            try {
                const products = await this.getProducts();
                const productIndex = products.findIndex((product ) => product.id === id);
                if (productIndex === -1) {
                    throw new Error(`Producto con id ${id} no encontrado`);
                }
                products.splice(productIndex, 1);
                await fs.writeFile(this.productsFile, JSON.stringify(products, null, 2));
            } catch (error) {
                console.error("Error al eliminar producto: ", error);
                throw error;
            }
        } else {
            throw new Error("ID inválido. Debe ser un UUID válido.");
        }
    }

} 

module.exports = ProductManager;