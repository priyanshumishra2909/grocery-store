/* ==========================================
   🛍️ 1. UI Toggle Features (Navbar, Cart, Login)
   ========================================== */
let searchForm = document.querySelector('.search-form');
let shoppingCart = document.querySelector('.shopping-cart');
let loginForm = document.querySelector('.login-from');
let navbar = document.querySelector('.nvabar');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#cart-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    navbar.classList.remove('active');
}

document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
}

window.onscroll = () => {
    searchForm.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginForm.classList.remove('active');
    navbar.classList.remove('active');
}

/* ==========================================
   🛒 2. Cart Core & Payment System
   ========================================== */
let cartItemsContainer = document.querySelector(".shopping-cart");
let totalElement = document.querySelector(".total");
let checkoutButton = document.querySelector("#checkout-btn");

// payment modal components
let paymentModal = document.querySelector("#paymentModal");
let modalTotal = document.querySelector("#modalTotal");
let qrImage = document.querySelector(".qr-image");
let paymentSuccessBtn = document.querySelector("#paymentSuccessBtn");
let paymentCancelBtn = document.querySelector("#paymentCancelBtn");

let cart = [];
let total = 0;

// Add to cart functionality
let addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        
        let productBox = button.closest(".box"); 
        if (!productBox) return;

        let nameElement = productBox.querySelector("h1");
        let priceElement = productBox.querySelector(".price");
        let imgElement = productBox.querySelector("img");

        let productName = nameElement ? nameElement.innerText : "Fresh Product";
        let productPriceRaw = priceElement ? priceElement.innerText : "$0.00";
        let productImage = imgElement ? imgElement.src : "";

        // Extract numerical price
        let priceNum = parseFloat(productPriceRaw.replace(/[^0-9.]/g, '')) || 0;

        addToCart(productName, priceNum, productImage);
    });
});

function addToCart(name, price, image) {
    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ name, price, image, quantity: 1 });
    }

    updateCartUI();
}

function updateCartUI() {
    // Keep total and checkout button, clear old items
    cartItemsContainer.innerHTML = '';
    total = 0;

    cart.forEach((item, index) => {
        let itemTotal = item.price * item.quantity;
        total += itemTotal;

        let cartBox = document.createElement("div");
        cartBox.classList.add("box");
        cartBox.innerHTML = `
            <i class="fa fa-trash trash-btn" data-index="${index}"></i>
            <img src="${item.image}" alt="">
            <div class="content">
                <h3>${item.name}</h3>
                <span class="price">₹${item.price.toFixed(2)}</span>
                <span class="quantity">Qty : ${item.quantity}</span>
            </div>
        `;
        cartItemsContainer.appendChild(cartBox);
    });

    // Append Total and Checkout Button at the bottom
    let totalDiv = document.createElement("div");
    totalDiv.classList.add("total");
    totalDiv.innerHTML = `Total : ₹${total.toFixed(2)}`;
    cartItemsContainer.appendChild(totalDiv);

    let checkoutBtn = document.createElement("a");
    checkoutBtn.href = "#";
    checkoutBtn.classList.add("btn");
    checkoutBtn.id = "checkout-btn";
    checkoutBtn.innerText = "checkout";
    cartItemsContainer.appendChild(checkoutBtn);

    // Re-bind click event to the newly created checkout button
    checkoutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openPaymentModal();
    });

    // Add delete functionality
    document.querySelectorAll(".trash-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            let index = btn.getAttribute("data-index");
            cart.splice(index, 1);
            updateCartUI();
        });
    });
}

/* ==========================================
   💳 3. Paytm QR Code Modal Controls
   ========================================== */
function openPaymentModal() {
    if (cart.length === 0 || total === 0) {
        alert("Your cart is empty! Please add some products first")
        return;
    }

    // Dynamic UPI Link Generation
    let upiID = "priyanshumishra2909@ptaxis";
    let name = "Priyanshu Mishra";
    let dynamicUpiUrl = `upi://pay?pa=${upiID}&pn=${encodeURIComponent(name)}&am=${total.toFixed(2)}&cu=INR`;
    
    // Google Chart API to render QR Code instantly
    let qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(dynamicUpiUrl)}`;

    if(qrImage) qrImage.src = qrApiUrl;
    if(modalTotal) modalTotal.innerText = `Total Amount: ₹${total.toFixed(2)}`;
    if(paymentModal) paymentModal.style.display = "flex";
}

// Close Modal Events
if(paymentCancelBtn) {
    paymentCancelBtn.onclick = () => {
        paymentModal.style.display = "none";
    }
}

if(paymentSuccessBtn) {
    paymentSuccessBtn.onclick = () => {
        alert("Thank you! Your payment request has been received.");
        paymentModal.style.style.display = "none";
        cart = [];
        updateCartUI();
    }
}

/* ==========================================
   🔄 4. Swiper Slider Initialization
   ========================================== */
var swiper = new Swiper(".product-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

var swiperReview = new Swiper(".review-slider", {
    loop: true,
    spaceBetween: 20,
    autoplay: {
        delay: 7500,
        disableOnInteraction: false,
    },
    breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
    },
});

async function loadProducts() {
    const response = await fetch("http://127.0.0.1:5000/products");
    const products = await response.json();

    const container = document.getElementById("productsContainer");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
            <div class="swiper-slide box">
                <img src="${product.image}">
                <h1>${product.name}</h1>

                <div class="price">
                    ₹${product.price}
                </div>

                <button
                    class="btn add-cart"
                    onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

loadProducts();
async function loadProducts() {

    const response = await fetch("http://127.0.0.1:5000/products");
    const products = await response.json();

    const container = document.getElementById("productsContainer");
    container.innerHTML = "";

    products.forEach(product => {
        container.innerHTML += `
        <div class="swiper-slide box">

            <img src="${product.image}" alt="">

            <h1>${product.name}</h1>

            <div class="price">₹${product.price}</div>

            <div class="stars">
                <i class="fa fa-star"></i>
                <i class="fa fa-star"></i>
                <i class="fa fa-star"></i>
                <i class="fa fa-star"></i>
                <i class="fa fa-star-half"></i>
            </div>

            <button
                class="btn add-cart"
                onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">
                Add to Cart
            </button>

        </div>
        `;
    });

    new Swiper(".product-slider", {
        loop: true,
        spaceBetween: 20,
        autoplay: {
            delay: 7500,
            disableOnInteraction: false,
        },
        breakpoints: {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        },
    });
}
