import React from "react";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from 'firebase/firestore'
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBz2UmSfCux6Pt40KlB2yM0pGiDaMZI-uA",
  authDomain: "olx-clone-ed6e0.firebaseapp.com",
  projectId: "olx-clone-ed6e0",
  storageBucket: "olx-clone-ed6e0.firebasestorage.app",
  messagingSenderId: "226599424836",
  appId: "1:226599424836:web:f6b6a7a7c47cae2c1afd11",
  measurementId: "G-XRP889TJJ1"
};


const firebase = initializeApp(firebaseConfig);
const auth = getAuth(firebase)
const db = getFirestore(firebase)
const storage = getStorage(firebase)
export { auth, db, storage, firebase }