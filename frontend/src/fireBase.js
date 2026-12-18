import { initializeApp } from "firebase/app";
import { getAuth ,GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "automate-ai-510bd.firebaseapp.com",
  projectId: "automate-ai-510bd",
  storageBucket: "automate-ai-510bd.firebasestorage.app",
  messagingSenderId: "995600622613",
  appId: "1:995600622613:web:2376f1fe32d679725a1a1c"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
