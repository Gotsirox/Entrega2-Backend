const fs= require("fs").promises;
const path = require("path");
const {v4: uuidv4}= require("uuid");
const uuid = require("uuid");
const dataFilePath = path.join(__dirname,"../", "data", "carts.json");

class CartManager {
    constructor() {
        this.cartsFile = path.join(dataFilePath);
    }
    async getCarts() {
        try {
            const data = await fs.readFile(this.cartsFile, "utf-8");
            return JSON.parse(data);
        } catch (error) {
            console.error("Error al leer archivo de carritos: ", error);
            throw error;
        }
    }

    async addCart(products) {
        try{
            const carts = await this.getCarts();
            const newCart = {
                id: uuidv4(),
                products: products}
            carts.push(newCart);
            await fs.writeFile(this.cartsFile, JSON.stringify(carts, null, 2));
            return newCart;
        } catch (error) {
            console.error("Error al agregar carrito: ", error);
            throw error;
        }
    }

    async getProductsCartByCartId(id) {
            if (uuid.validate(id)) {
                try {
                    const carts = await this.getCarts();
                    const cartId = carts.find(cart => cart.id === id);
                    if(!cartId) {
                        throw new Error(`Carrito con id ${id} no encontrado`);
                    }
                    return cartId.products;

                } catch (error) {
                    console.error("Error al buscar carrito por id: ", error);
                    throw error;
                }
            }
            else {
                throw new Error("ID inválido. Debe ser un UUID válido.");
            }
    }

    async addProductToCart(cartId, products) {
        if (uuid.validate(cartId)) {
            try {
                const carts = await this.getCarts();
                const cartIndex = carts.findIndex((cart) => cart.id === cartId);
                if (cartIndex === -1) {
                    throw new Error(`Carrito con id ${cartId} no encontrado`);
                }
                products.map((product) => {
                    const productIndex = carts[cartIndex].products.findIndex((p) => p.id === product.id);
                    if (productIndex === -1) {
                        carts[cartIndex].products.push({id: product.id, quantity: product.quantity});
                    } else {
                        carts[cartIndex].products[productIndex].quantity += product.quantity;
                    }
                });
                await fs.writeFile(this.cartsFile, JSON.stringify(carts, null, 2));
            } catch (error) {
                console.error("Error al agregar producto al carrito: ", error);
                throw error;
            }
        }
        else {
            throw new Error("ID inválido. Debe ser un UUID válido.");
        }
    }


}

module.exports = CartManager;
