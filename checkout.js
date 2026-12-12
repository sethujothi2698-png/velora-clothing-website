// GET CART DATA
let cart = JSON.parse(localStorage.getItem("veloraCart")) || [];

// GET HTML ELEMENTS
const checkoutItems = document.getElementById("checkoutItems");
const subtotalElement = document.getElementById("checkoutSubtotal");
const totalElement = document.getElementById("checkoutTotal");
const checkoutForm = document.getElementById("checkoutForm");

// TOTAL AMOUNT
let total = 0;


// DISPLAY CHECKOUT PRODUCTS
function displayCheckout() {

    checkoutItems.innerHTML = "";
    total = 0;

    if (cart.length === 0) {

        checkoutItems.innerHTML = `
            <p>Your shopping bag is empty.</p>
            <br>
            <a href="home.html">Continue Shopping</a>
        `;

        subtotalElement.textContent = "₹0";
        totalElement.textContent = "₹0";

        checkoutForm.querySelector("button").disabled = true;

        return;
    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        const product = document.createElement("div");
        product.className = "checkout-product";

        // PRODUCT IMAGE
        const image = document.createElement("img");
        image.src = item.image || "https://placehold.co/300x400?text=VELORA";
        image.alt = item.name;

        // PRODUCT DETAILS
        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = item.name;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        const price = document.createElement("p");
        price.textContent = "₹" + (item.price * item.quantity);

        details.append(name, quantity, price);

        product.append(image, details);

        checkoutItems.appendChild(product);

    });

    // UPDATE TOTAL
    subtotalElement.textContent = "₹" + total;
    totalElement.textContent = "₹" + total;

}


// PLACE DEMO ORDER
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");
        return;

    }

    // GET CUSTOMER NAME
    const customerName = document.getElementById("customerName").value.trim();

    // CREATE DEMO ORDER ID
    const orderId = "VELORA-" + Date.now();

    // SAVE DEMO ORDER ID
    localStorage.setItem("veloraOrderId", orderId);

    // SAVE CUSTOMER NAME
    localStorage.setItem("veloraCustomerName", customerName);

    // CLEAR CART
    localStorage.removeItem("veloraCart");

    // GO TO SUCCESS PAGE
    window.location.href = "success.html";

});


// INITIAL DISPLAY
displayCheckout();