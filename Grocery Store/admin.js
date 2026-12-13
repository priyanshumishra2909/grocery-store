// ==========================
// Upload Image to Cloudinary
// ==========================

async function uploadImage(file) {

    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", "grocery");

    const response = await fetch(
        "https://api.cloudinary.com/v1_1/tzabcxax/image/upload",
        {
            method: "POST",
            body: data
        }
    );

    const result = await response.json();

    return result.secure_url;
}
// ==========================
// Add Product
// ==========================

const productForm = document.getElementById("productForm");

productForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const imageFile = document.getElementById("image").files[0];

const imageUrl = await uploadImage(imageFile);

const product = {
    name: document.getElementById("name").value,
    price: document.getElementById("price").value,
    category: document.getElementById("category").value,
    quantity: document.getElementById("quantity").value,
    image: imageUrl
};
    const response = await fetch("http://127.0.0.1:5000/products", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(product)

    });

    const result = await response.json();

    alert(result.message);

    productForm.reset();

    loadProducts();

});


// ==========================
// Load Products
// ==========================

async function loadProducts() {

    const response = await fetch("http://127.0.0.1:5000/products");
    const products = await response.json();

    const table = document.getElementById("productTable");
    table.innerHTML = "";

    let totalStock = 0;
    let totalValue = 0;
    let categorySet = new Set();

    products.forEach(product => {

        totalStock += Number(product.quantity);
        totalValue += Number(product.price) * Number(product.quantity);
        categorySet.add(product.category);

        table.innerHTML += `
        <tr>

            <td>${product.id}</td>

            <td>
                <img src="${product.image}"
                     style="width:70px;height:70px;border-radius:8px;object-fit:cover;">
            </td>

            <td>${product.name}</td>

            <td>₹${product.price}</td>

            <td>${product.category}</td>

            <td>${product.quantity}</td>

            <td>
                <button onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>

        </tr>
        `;
    });

    // Dashboard Update
    document.getElementById("totalProducts").innerText = products.length;
    document.getElementById("totalStock").innerText = totalStock;
    document.getElementById("categories").innerText = categorySet.size;
    document.getElementById("inventoryValue").innerText = "₹" + totalValue;
}

// ==========================
// Delete Product
// ==========================

async function deleteProduct(id) {

    if (!confirm("Delete this product?")) return;

    await fetch(`http://127.0.0.1:5000/products/${id}`, {

        method: "DELETE"

    });

    loadProducts();

}


// Load products automatically

loadProducts();

