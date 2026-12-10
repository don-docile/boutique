import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
    initializeFirestore,
    persistentLocalCache,
    persistentMultipleTabManager
} from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyC1AyCv4qMx98e43cJlghxFWAU5WFIoJLA",
  authDomain: "boutique-e1042.firebaseapp.com",
  projectId: "boutique-e1042",
  storageBucket: "boutique-e1042.firebasestorage.app",
  messagingSenderId: "308860078583",
  appId: "1:308860078583:web:137ccfb47c91634586c6f2",
  measurementId: "G-P9GVLD3NTJ"
};


const app = initializeApp(firebaseConfig);

export const db = initializeFirestore(app, {
    localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager()
    })
});

export const auth = getAuth(app);
