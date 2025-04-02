import { initializeApp } from "firebase/app";
import { Auth, getAuth } from "firebase/auth";
import { Firestore, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAovxtajC9GIgrfguPbp3Wfv1jfFOkQe3s",
  authDomain: "chatapp-29d65.firebaseapp.com",
  projectId: "chatapp-29d65",
  storageBucket: "chatapp-29d65.firebasestorage.app",
  messagingSenderId: "124958198167",
  appId: "1:124958198167:web:43f71ced34ba65ffd01cd2",
  measurementId: "G-X7Q2Z1VQ1B"
};

export const app = initializeApp(firebaseConfig);
export const auth : Auth = getAuth();
export const db : Firestore = getFirestore()
