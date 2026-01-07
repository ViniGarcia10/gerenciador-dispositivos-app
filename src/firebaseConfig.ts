// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { Firestore, getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1fIedxRfHvKqD1cVCEPltCTolmPVDJhE",
  authDomain: "project-teste-adc79.firebaseapp.com",
  databaseURL: "https://project-teste-adc79.firebaseio.com",
  projectId: "project-teste-adc79",
  storageBucket: "project-teste-adc79.firebasestorage.app",
  messagingSenderId: "447600417729",
  appId: "1:447600417729:web:c35f1335f6649d8d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 2. Defina o tipo explicitamente aqui
export const db: Firestore = getFirestore(app);