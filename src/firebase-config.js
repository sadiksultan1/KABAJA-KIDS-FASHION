// Replace the values below with your Firebase project's config
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD8exFcuECmUmQjP_AjMMGjc9aUbLjBTbU",
  authDomain: "kebu-kids-fashion.firebaseapp.com",
  projectId: "kebu-kids-fashion",
  storageBucket: "kebu-kids-fashion.firebasestorage.app",
  messagingSenderId: "36322225754",
  appId: "1:36322225754:web:929f4d4fd5b66d18fff263",
  measurementId: "G-FKLL637XZQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
