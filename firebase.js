import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAA_aCAMTXZ7zXfq6xiSHhTAEJVX5PE6nI",
  authDomain: "task-manager-c7b57.firebaseapp.com",
  projectId: "task-manager-c7b57",
  storageBucket: "task-manager-c7b57.firebasestorage.app",
  messagingSenderId: "575084289234",
  appId: "1:575084289234:web:6e604dfb09d5226e6aa10b",
  measurementId: "G-P07EGYF68R",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
