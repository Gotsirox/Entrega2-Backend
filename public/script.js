const socket = io();

function deleteProduct(id) {
    socket.emit("deleteProduct", id);
}

socket.on("products", (products) => {
    const list = document.getElementById("productList");
    list.innerHTML = "";
    products.forEach(p => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${p.name}</strong> - $${p.price}<br>
                        ID: ${p.id} | Código: ${p.code} | Stock: ${p.stock} | Categoría: ${p.category}<br>
                        ${p.description}
                        <button onclick="deleteProduct('${p.id}')">Eliminar</button>`;
        list.appendChild(li);
    });
});

const addForm = document.getElementById("addProductForm");
if (addForm) {
    addForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const formData = new FormData(addForm);
        const product = {};
        formData.forEach((value, key) => {
            if (key === "thumbnails") {
                product[key] = value.split(",");
            } else if (key === "price" || key === "stock") {
                product[key] = parseInt(value);
            } else {
                product[key] = value;
            }
        });
        socket.emit("newProduct", product);
        addForm.reset();
    });
}