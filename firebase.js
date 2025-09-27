import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyA4x0oxB46PziJfQiIQYTlESxVnoIuSgYg",
  authDomain: "shelfwise-89be3.firebaseapp.com",
  projectId: "shelfwise-89be3",
  storageBucket: "shelfwise-89be3.firebasestorage.app",
  messagingSenderId: "832646400605",
  appId: "1:832646400605:web:1ce8d8d589d28020945bb4"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const auth = getAuth(app)

export { auth, db };
