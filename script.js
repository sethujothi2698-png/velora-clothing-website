import {
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    signInWithPopup,
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

import { auth } from "./firebase.js";

// Show / Hide Password
window.togglePassword = function () {
    const password = document.getElementById("password");
    password.type =
        password.type === "password" ? "text" : "password";
};

// Display messages
function showMessage(text) {
    document.getElementById("message").textContent = text;
}

// Login
window.loginUser = async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "home.html";
    } catch (error) {
        showMessage(error.message);
    }
};

// Sign Up
document.getElementById("signupLink").addEventListener("click", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (!email || !password) {
        showMessage("Enter email and password to create an account.");
        return;
    }

    try {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Account created successfully!");
        window.location.href = "home.html";
    } catch (error) {
        showMessage(error.message);
    }
});

// Google Login
window.googleLogin = async function () {
    const provider = new GoogleAuthProvider();

    try {
        await signInWithPopup(auth, provider);
        window.location.href = "home.html";
    } catch (error) {
        showMessage(error.message);
    }
};

// Forgot Password
document.getElementById("forgotLink").addEventListener("click", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;

    if (!email) {
        showMessage("Please enter your email address first.");
        return;
    }

    try {
        await sendPasswordResetEmail(auth, email);
        showMessage("Password reset link sent to your email!");
    } catch (error) {
        showMessage(error.message);
    }
});