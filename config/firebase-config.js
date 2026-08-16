// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBz-GH7yeQl4X1MGOEhr92oBLKv03T8sj0",
  authDomain: "emsproject9-bfb80.firebaseapp.com",
  projectId: "emsproject9-bfb80",
  storageBucket: "emsproject9-bfb80.firebasestorage.app",
  messagingSenderId: "415491739540",
  appId: "1:415491739540:web:68a083584344f740a6c981"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)