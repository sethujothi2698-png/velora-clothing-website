let cart = JSON.parse(localStorage.getItem("veloraCart")) || [];

const cartItems = document.getElementById("cartItems");
const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");
const checkoutBtn = document.getElementById("checkoutBtn");

// DISPLAY CART
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty">
                Your shopping bag is empty.
                <br><br>
                <a href="home.html">Continue Shopping</a>
            </p>
        `;

        subtotalElement.textContent = "₹0";
        totalElement.textContent = "₹0";

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        const product = document.createElement("div");
        product.className = "cart-item";

        // PRODUCT IMAGE
        const image = document.createElement("img");
        image.src = item.image || "https://placehold.co/300x400?text=VELORA";
        image.alt = item.name;

        // PRODUCT DETAILS
        const details = document.createElement("div");
        details.className = "cart-item-details";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" + item.price;

        // QUANTITY CONTROLS
        const quantityControls = document.createElement("div");
        quantityControls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "−";

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";

        // REMOVE BUTTON
        const remove = document.createElement("button");
        remove.textContent = "REMOVE";
        remove.className = "remove-btn";

        // DECREASE QUANTITY
        decrease.addEventListener("click", () => {

            if (cart[index].quantity > 1) {
                cart[index].quantity--;
                saveCart();
            }

        });

        // INCREASE QUANTITY
        increase.addEventListener("click", () => {

            cart[index].quantity++;
            saveCart();

        });

        // REMOVE PRODUCT
        remove.addEventListener("click", () => {

            cart.splice(index, 1);
            saveCart();

        });

        quantityControls.append(
            decrease,
            quantity,
            increase
        );

        details.append(
            name,
            price,
            quantityControls,
            remove
        );

        product.append(image, details);

        cartItems.appendChild(product);

    });

    // UPDATE TOTAL
    subtotalElement.textContent = "₹" + total;
    totalElement.textContent = "₹" + total;

}

// SAVE CART
function saveCart() {

    localStorage.setItem(
        "veloraCart",
        JSON.stringify(cart)
    );

    displayCart();

}

// CHECKOUT BUTTON
checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {

        alert("Your shopping bag is empty!");
        return;

    }

    window.location.href = "checkout.html";

});

// INITIAL DISPLAY
displayCart();