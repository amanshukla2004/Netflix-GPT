// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2Z77-wtai3-Qof5lVyyadBla0Q4s1G7E",
  authDomain: "netflixgpt-amanshukla2004.firebaseapp.com",
  projectId: "netflixgpt-amanshukla2004",
  storageBucket: "netflixgpt-amanshukla2004.firebasestorage.app",
  messagingSenderId: "317291107802",
  appId: "1:317291107802:web:97fd85d3e8ce88c3e0dce3",
  measurementId: "G-L2QD2B6P22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export const auth = getAuth();