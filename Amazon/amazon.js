const productContainer = document.querySelector("#product-container");
const search = document.querySelector("#search");
const cartItems = document.querySelector("#cart-items");
const total = document.querySelector("#total");
const cartCount = document.querySelector("#cart-count");
const checkout = document.querySelector("#checkout");
const filterBtns = document.querySelectorAll(".filter-btn");

// Product Data

const products = [
    {
        id: 1,
        name: "Smartphone",
        price: 15999,
        category: "Electronics",
        image: "📱"
    },
    {
        id: 2,
        name: "Laptop",
        price: 45999,
        category: "Electronics",
        image: "💻"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1999,
        category: "Electronics",
        image: "🎧"
    },
    {
        id: 4,
        name: "T-Shirt",
        price: 599,
        category: "Fashion",
        image: "👕"
    },
    {
        id: 5,
        name: "Shoes",
        price: 2499,
        category: "Fashion",
        image: "👟"
    },
    {
        id: 6,
        name: "Watch",
        price: 1299,
        category: "Fashion",
        image: "⌚"
    },
    {
        id: 7,
        name: "Table Lamp",
        price: 899,
        category: "Home",
        image: "💡"
    },
    {
        id: 8,
        name: "Chair",
        price: 2999,
        category: "Home",
        image: "🪑"
    }
];

let cart = [];
let selectedCategory = "All";

// Display Products

function displayProducts() {

    productContainer.innerHTML = "";

    const searchValue = search.value.toLowerCase().trim();

    const filteredProducts = products.filter((product) => {

        const matchesSearch = product.name.toLowerCase()
            .includes(searchValue);

        const matchesCategory = selectedCategory === "All"
            || product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (filteredProducts.length === 0) {
        productContainer.innerText = "No products found!";
        return;
    }

    filteredProducts.forEach((product) => {

        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>₹${product.price.toLocaleString("en-IN")}</p>
            <button class="add-btn">Add to Cart 🛒</button>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            addToCart(product.id);
        });

        productContainer.appendChild(card);
    });
}

// Add Product to Cart

function addToCart(id) {

    const product = products.find((item) => item.id === id);

    const existingProduct = cart.find((item) => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    displayCart();
}

// Display Cart

function displayCart() {

    cartItems.innerHTML = "";

    let totalPrice = 0;
    let totalQuantity = 0;

    if (cart.length === 0) {
        cartItems.innerText = "Your shopping cart is empty!";
    }

    cart.forEach((product) => {

        totalPrice += product.price * product.quantity;
        totalQuantity += product.quantity;

        const item = document.createElement("div");
        item.classList.add("cart-item");

        item.innerHTML = `
            <div>
                <h3>${product.image} ${product.name}</h3>
                <p>₹${product.price.toLocaleString("en-IN")} × ${product.quantity}</p>
            </div>

            <div class="cart-buttons">
                <button class="minus-btn">−</button>
                <span>${product.quantity}</span>
                <button class="plus-btn">+</button>
                <button class="remove-btn">❌</button>
            </div>
        `;

        item.querySelector(".minus-btn").addEventListener("click", () => {
            changeQuantity(product.id, -1);
        });

        item.querySelector(".plus-btn").addEventListener("click", () => {
            changeQuantity(product.id, 1);
        });

        item.querySelector(".remove-btn").addEventListener("click", () => {
            removeFromCart(product.id);
        });

        cartItems.appendChild(item);
    });

    total.innerText = totalPrice.toLocaleString("en-IN");
    cartCount.innerText = totalQuantity;
}

// Change Quantity

function changeQuantity(id, amount) {

    const product = cart.find((item) => item.id === id);

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    displayCart();
}

// Remove Product from Cart

function removeFromCart(id) {

    cart = cart.filter((product) => product.id !== id);

    displayCart();
}

// Search Products

search.addEventListener("input", () => {
    displayProducts();
});

// Filter Products

filterBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        selectedCategory = btn.dataset.category;

        filterBtns.forEach((button) => {
            button.classList.remove("active");
        });

        btn.classList.add("active");

        displayProducts();
    });
});

// Checkout

checkout.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderTotal = cart.reduce((sum, product) => {
        return sum + product.price * product.quantity;
    }, 0);

    alert(
        "🎉 Order Placed Successfully!\n" +
        "Total Amount: ₹" + orderTotal.toLocaleString("en-IN") +
        "\nThank you for shopping!"
    );

    cart = [];

    displayCart();
});

// Start App

displayProducts();
displayCart();