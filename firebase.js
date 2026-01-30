// REPLACE WITH YOUR FIREBASE CONFIGURATION
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyApXRTvVa5cGBmWAQz_jGo9bfdCwFsQBJ8",
    authDomain: "canvasplustwo.firebaseapp.com",
    databaseURL: "https://canvasplustwo-default-rtdb.firebaseio.com",
    projectId: "canvasplustwo",
    storageBucket: "canvasplustwo.firebasestorage.app",
    messagingSenderId: "626225186522",
    appId: "1:626225186522:web:b9d1d59489f79e270e47e3",
    measurementId: "G-Q8D1VPT5E2"
  };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };