// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyAASRbprVnYB0hjRRdLT1EzweOQ3Wvz1rw",
  authDomain: "portfolio-282a8.firebaseapp.com",
  projectId: "portfolio-282a8",
  storageBucket: "portfolio-282a8.appspot.com",
  messagingSenderId: "318214080991",
  appId: "1:318214080991:web:84ccdaf3015bfc2eb95c6a"
  // measurementId is optional
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
