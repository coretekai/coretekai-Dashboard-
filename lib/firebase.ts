import { initializeApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyACLtp6TOWyH27urTsmBOt5DSb1YScMl1Y",
  authDomain: "coretekai.firebaseapp.com",
  projectId: "coretekai",
  storageBucket: "coretekai.firebasestorage.app",
  messagingSenderId: "974616711266",
  appId: "1:974616711266:web:3d9b1f4029be5ba6bb413b",
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
