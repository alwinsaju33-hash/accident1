// Firebase Configuration
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCUHZRMUi-rGbNqWIdIdc1VjXuG0FyAdP0",
    authDomain: "accident-detection-86795.firebaseapp.com",
    projectId: "accident-detection-86795",
    storageBucket: "accident-detection-86795.firebasestorage.app",
    messagingSenderId: "480336613567",
    appId: "1:480336613567:web:7ff3bb535d6d05d01eb60a",
    measurementId: "G-M4CWDVL6GF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
