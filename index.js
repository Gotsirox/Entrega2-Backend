const http = require("http");
const app = require("./src/app");
const { initSocket } = require("./src/utils/socket");
const productsManager = require("./src/dao/ProductManager");
const productsmanager = new productsManager();

const PORT = 8080;
const httpServer = http.createServer(app);
const io = initSocket(httpServer);

io.on("connection", async (socket) => {
    const products = await productsmanager.getProducts();
    socket.emit("products", products);

    socket.on("newProduct", async (productData) => {
        try {
            await productsmanager.addProduct(productData);
            const updatedProducts = await productsmanager.getProducts();
            io.emit("products", updatedProducts);
        } catch (error) {
            socket.emit("error", error.message);
        }
    });

    socket.on("deleteProduct", async (id) => {
        try {
            await productsmanager.deleteProduct(id);
            const updatedProducts = await productsmanager.getProducts();
            io.emit("products", updatedProducts);
        } catch (error) {
            socket.emit("error", error.message);
        }
    });
});

httpServer.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});