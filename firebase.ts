
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, PhoneAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

// User provided config
const firebaseConfig = {
  apiKey: "AIzaSyBTCQ_wxr3kz0bYoQE8miEx7MFmjK_KQM8",
  authDomain: "lmsvai-f1d15.firebaseapp.com",
  projectId: "lmsvai-f1d15",
  storageBucket: "lmsvai-f1d15.firebasestorage.app",
  messagingSenderId: "460263047696",
  appId: "1:460263047696:web:e539d9dc3aaa85a3804095",
  measurementId: "G-3LJ4TECEKN"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

export default app;
