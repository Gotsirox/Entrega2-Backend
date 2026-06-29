const productsManager = require('../dao/ProductManager')
const productsmanager = new productsManager();

class productsService{
    static async getProductById(id){ 
        try{
            const product = await productsmanager.getProductsById(id.pid);
            if(!product){
                
                throw new Error("Producto no encontrado.")
            }
            return product;
        } catch(error){
            throw new Error ("Error al obtener producto por ID.")
        }
    }
    static async getAllProducts(){
        try{
            const products = await productsmanager.getProducts();
            if(!products){
                throw new Error("Productos no encontrados.")
            }
            return products;
        } catch(error){
            throw new Error ("Error al obtener todos los productos.")
        }
    }

    static async addProduct(productData){
        try{
            const newProduct = await productsmanager.addProduct(productData);
            return newProduct;
        } catch(error){
            throw new Error("Error al crear el producto.");
        }
    }

    static async updateProduct(id, updatedData){
        try{
            const updatedProduct = await productsmanager.updateProduct(id, updatedData);
            return updatedProduct;
        } catch(error){
            throw new Error("Error al actualizar el producto.");
        }
    }

    static async deleteProduct(pid){
        try{
            await productsmanager.deleteProduct(pid);
        } catch(error){
            throw new Error("Error al eliminar el producto.");
        }
    }

}

module.exports = productsService;