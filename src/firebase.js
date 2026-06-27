import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBirjLazLplclghvJNgGCXBPa_SXAI2i9o",
  authDomain: "pharmacy-app-40498.firebaseapp.com",
  projectId: "pharmacy-app-40498",
  storageBucket: "pharmacy-app-40498.firebasestorage.app",
  messagingSenderId: "216876049968",
  appId: "1:216876049968:web:e5dee780953769b8afeff5",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);