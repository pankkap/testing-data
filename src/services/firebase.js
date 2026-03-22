import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDuIG0MEwUn80rCI17wCJP4dbjKW21oA-M",
  authDomain: "testing-44f1b.firebaseapp.com",
  projectId: "testing-44f1b",
  storageBucket: "testing-44f1b.firebasestorage.app",
  messagingSenderId: "699518284921",
  appId: "1:699518284921:web:1b0c03dc9e9c969da710a8"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);