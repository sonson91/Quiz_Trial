// GANTI dengan config dari Firebase Console > Project settings > Your apps (Web)
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC1BuQQRUMIeyY3WhKYw--6UwFMD7BezGg",
  authDomain: "kuis-44d46.firebaseapp.com",
  projectId: "kuis-44d46",
  storageBucket: "kuis-44d46.firebasestorage.app",
  messagingSenderId: "785351927890",
  appId: "1:785351927890:web:40da1253dc1d72a078d78b",
  measurementId: "G-5E63NEW1C1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
