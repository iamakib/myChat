import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBdBxMovBUK9L9_b93fImb3GHODR8w7sbE",
    authDomain: "mychat-29be7.firebaseapp.com",
    projectId: "mychat-29be7",
    storageBucket: "mychat-29be7.firebasestorage.app",
    messagingSenderId: "554278488940",
    appId: "1:554278488940:web:a11cc246fa8c7c0a5b8149"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();