import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyDTnhh8x1GQVH5w9XWhYGhsvHl4F94Si9g",
  authDomain: "game-project-f862c.firebaseapp.com",
  projectId: "game-project-f862c",
  storageBucket: "game-project-f862c.firebasestorage.app",
  messagingSenderId: "277467746489",
  appId: "1:277467746489:web:ed9c890442458b1d2d0b68",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);