import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCUbwbSdzU7pLKqoYJs8BzjE3ESlWkqjfg",
  authDomain: "fashion-store-website-557db.firebaseapp.com",
  projectId: "fashion-store-website-557db",
  storageBucket: "fashion-store-website-557db.firebasestorage.app",
  messagingSenderId: "974799834308",
  appId: "1:974799834308:web:1cc0e39aad4fc6c90b8d91"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);