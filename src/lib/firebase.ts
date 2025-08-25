import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, connectFirestoreEmulator } from "firebase/firestore";
import { getStorage, connectStorageEmulator } from "firebase/storage";

const firebaseConfig = {
  projectId: "urbaneye-h7k3r",
  appId: "1:173881896494:web:9cf14c3de36108d1d939bf",
  storageBucket: "urbaneye-h7k3r.firebasestorage.app",
  apiKey: "AIzaSyCrTGUZSFuc5pELRrDkUhsCq0DOIdbzTnM",
  authDomain: "urbaneye-h7k3r.firebaseapp.com",
  messagingSenderId: "173881896494",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const storage = getStorage(app);

// Connect to emulators in development
if (typeof window !== "undefined" && window.location.hostname === "localhost") {
    try {
        console.log("Connecting to Firebase Emulators");
        connectFirestoreEmulator(db, 'localhost', 8080);
        connectStorageEmulator(storage, 'localhost', 9199);
    } catch (e) {
        console.error("Failed to connect to Firebase emulators", e);
    }
}


export { app, db, storage };
