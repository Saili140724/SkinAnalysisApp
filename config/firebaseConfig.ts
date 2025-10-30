// config/firebaseConfig.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDR0meYSPlqCFStVC6AfcErzC5y-UK7mTw",
  authDomain: "dermacareapp-96dd6.firebaseapp.com",
  projectId: "dermacareapp-96dd6",
  storageBucket: "dermacareapp-96dd6.firebasestorage.app",
  messagingSenderId: "380484441235",
  appId: "1:380484441235:web:155ce895a0a88b86eaa966",
  measurementId: "G-XYRQ0QJFTM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Add Firebase Auth
export const auth = getAuth(app);
