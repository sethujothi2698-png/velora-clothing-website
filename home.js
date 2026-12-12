import { signOut } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { auth } from "./firebase.js";

// LOGOUT
window.logout = async function () {
    try {
        await signOut(auth);
        alert("Logged out successfully!");
        window.location.href = "index.html";
    } catch (error) {
        alert(error.message);
    }
};

// CART COUNT
function updateCartCount() {
    const cart = JSON.parse(
        localStorage.getItem("veloraCart")
    ) || [];

    const count = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }
}

// ADD TO CART
document.querySelectorAll(".product").forEach((product) => {

    const name = product.querySelector("h3").textContent;

    const priceText = product.querySelector("p").textContent;

    const price = Number(priceText.replace(/[^\d]/g, ""));

    const image = product.querySelector("img").src;

    const button = document.createElement("button");

    button.textContent = "ADD TO BAG";
    button.className = "add-cart-btn";

    product.appendChild(button);

    button.addEventListener("click", () => {

        let cart = JSON.parse(
            localStorage.getItem("veloraCart")
        ) || [];

        const existingProduct = cart.find(
            item => item.name === name
        );

        if (existingProduct) {

            existingProduct.quantity += 1;

        } else {

            cart.push({
                name: name,
                price: price,
                image: image,
                quantity: 1
            });

        }

        localStorage.setItem(
            "veloraCart",
            JSON.stringify(cart)
        );

        updateCartCount();

        alert(name + " added to your shopping bag!");

    });

});

// INITIAL COUNT
updateCartCount();