// Product List
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1299,
        image: "🎧",
        category: "Electronics"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1999,
        image: "⌚",
        category: "Electronics"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1499,
        image: "👟",
        category: "Fashion"
    },
    {
        id: 4,
        name: "Backpack",
        price: 899,
        image: "🎒",
        category: "Accessories"
    },
    {
        id: 5,
        name: "Coffee Mug",
        price: 299,
        image: "☕",
        category: "Home"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 599,
        image: "🕶️",
        category: "Fashion"
    },
    {
        id: 7,
        name: "Bluetooth Speaker",
        price: 1199,
        image: "🔊",
        category: "Electronics"
    },
    {
        id: 8,
        name: "Water Bottle",
        price: 399,
        image: "🍶",
        category: "Accessories"
    }
];

// Load Cart from Local Storage
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// Format Price
function formatPrice(price) {
    return price.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}

// Display Products
function displayProducts() {
    const productList = document.getElementById("product-list");

    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${product.image}</div>
            <h3>${product.name}</h3>
            <p>${formatPrice(product.price)}</p>
            <button class="add-btn" data-id="${product.id}">
                Add to Cart
            </button>
        </div>
    `).join("");
}

// Add Product to Cart
function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    saveCart();
}

// Change Product Quantity
function changeQuantity(id, delta) {
    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}

// Remove Product
function removeItem(id) {
    delete cart[id];
    saveCart();
}

// Save Cart
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

// Calculate Total
function calculateTotals() {
    const subtotal = Object.keys(cart).reduce((sum, id) => {
        const product = products.find(
            item => item.id === Number(id)
        );

        return sum + product.price * cart[id];
    }, 0);

    const delivery = subtotal > 0 && subtotal < 500 ? 40 : 0;

    return {
        subtotal: subtotal,
        delivery: delivery,
        total: subtotal + delivery
    };
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");

    let totalItems = Object.values(cart).reduce(
        (sum, quantity) => sum + quantity, 0
    );

    cartCount.textContent = totalItems;

    if (totalItems === 0) {
        cartItems.innerHTML = "<p>Your cart is empty. Start shopping!</p>";
    } else {
        cartItems.innerHTML = Object.keys(cart).map(id => {
            const product = products.find(
                item => item.id === Number(id)
            );

            const quantity = cart[id];

            return `
                <div class="cart-item">
                    <div>
                        <strong>${product.name}</strong>
                        <p>${formatPrice(product.price)} × ${quantity}</p>
                    </div>

                    <div class="quantity-controls">
                        <button data-action="decrease" data-id="${id}">-</button>
                        <span>${quantity}</span>
                        <button data-action="increase" data-id="${id}">+</button>
                        <button class="remove-btn" data-action="remove" data-id="${id}">
                            Remove
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const totals = calculateTotals();

    document.getElementById("subtotal").textContent =
        formatPrice(totals.subtotal);

    document.getElementById("delivery").textContent =
        formatPrice(totals.delivery);

    document.getElementById("total").textContent =
        formatPrice(totals.total);
}

// Handle Product Buttons
document.getElementById("product-list").addEventListener("click", function(event) {
    const button = event.target.closest(".add-btn");

    if (button) {
        addToCart(Number(button.dataset.id));
    }
});

// Handle Cart Buttons
document.getElementById("cart-items").addEventListener("click", function(event) {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(id, 1);
    } else if (action === "decrease") {
        changeQuantity(id, -1);
    } else if (action === "remove") {
        removeItem(id);
    }
});

// Checkout Preview
const checkoutModal = document.getElementById("checkout-modal");

document.getElementById("checkout-btn").addEventListener("click", function() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const totals = calculateTotals();

    const checkoutDetails = document.getElementById("checkout-details");

    checkoutDetails.innerHTML = `
        <h3>Order Details</h3>
        <p>Total Items: ${Object.values(cart).reduce((a, b) => a + b, 0)}</p>
        <p>Subtotal: ${formatPrice(totals.subtotal)}</p>
        <p>Delivery: ${formatPrice(totals.delivery)}</p>
        <h3>Grand Total: ${formatPrice(totals.total)}</h3>
        <p>Thank you for shopping with Mini Shop!</p>
        <p><strong>Demo Checkout - No Payment Required.</strong></p>
    `;

    checkoutModal.showModal();
});

// Close Checkout
document.getElementById("close-modal").addEventListener("click", function() {
    checkoutModal.close();
});

// Start Application
displayProducts();
displayCart();