// ---------------- CART COUNT ----------------
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let count = cart.length;

    let badge = document.getElementById("cartCount");
    if (badge) badge.innerText = count;
}

document.addEventListener("DOMContentLoaded", updateCartCount);

// ---------------- ADD TO CART ----------------
function addToCart(id, name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        id: id,
        name: name,
        price: price,
        image: image
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Product Added To Cart!");
    updateCartCount();
}

// ---------------- SHOW CART ----------------
function showCart() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartData = document.getElementById("cartData");
    let total = 0;

    if (!cartData) return;

    cartData.innerHTML = "";

    cart.forEach((item, index) => {

        total += item.price;

        cartData.innerHTML += `
        <tr>
            <td>${item.name}</td>
            <td>₹${item.price}</td>
            <td>
                <button class="btn btn-danger btn-sm"
                onclick="removeItem(${index})">Remove</button>
            </td>
        </tr>
        `;
    });

    let totalSpan = document.getElementById("total");
    if (totalSpan) totalSpan.innerText = total;
}

// ---------------- REMOVE ITEM ----------------
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    showCart();
    updateCartCount();
}

// ---------------- CLEAR CART ----------------
function clearCart() {
    localStorage.removeItem("cart");
    showCart();
    updateCartCount();
}

// ---------------- CHECKOUT TOTAL ----------------
function loadCheckoutTotal() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cart.forEach(item => total += item.price);

    let span = document.getElementById("checkoutTotal");
    if (span) span.innerText = total;
}

// ---------------- GO TO PAYMENT ----------------
function goToPayment() {

    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;

    if (name === "" || address === "") {
        alert("Please fill required details");
        return;
    }

    window.location.href = "payment.html";
}

// ---------------- PLACE ORDER ----------------
function placeOrder() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    let total = 0;
    cart.forEach(item => total += item.price);

    let order = {
        id: "ORD" + Math.floor(Math.random() * 10000),
        date: new Date().toLocaleDateString(),
        products: cart,
        total: total
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.removeItem("cart");

    alert("Order Placed Successfully!");

    window.location.href = "order.html";
}

// ---------------- SHOW ORDERS ----------------
function showOrders() {

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    let orderData = document.getElementById("orderData");
    let noOrder = document.getElementById("noOrder");

    if (!orderData) return;

    orderData.innerHTML = "";

    if (orders.length === 0) {
        if (noOrder) noOrder.innerText = "No Orders Yet!";
        return;
    }

    orders.forEach(order => {

        let productNames = order.products.map(p => p.name).join(", ");

        orderData.innerHTML += `
        <tr>
            <td>${order.id}</td>
            <td>${order.date}</td>
            <td>${productNames}</td>
            <td>₹${order.total}</td>
        </tr>
        `;
    });
}

// ---------------- SEARCH PRODUCTS ----------------
function searchProducts() {

    let input = document.getElementById("searchInput");
    if (!input) return;

    let filter = input.value.toLowerCase();
    let products = document.querySelectorAll(".product-item");

    products.forEach(item => {

        let title = item.querySelector(".card-title").innerText.toLowerCase();

        if (title.includes(filter)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }
    });
}
