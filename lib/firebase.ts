import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: "AIzaSyCWcJqfCjtYviGAR0ab3G6Qchlq_9EZwDQ",
  authDomain: "plataforma-financeira-72e87.firebaseapp.com",
  projectId: "plataforma-financeira-72e87",
  storageBucket: "plataforma-financeira-72e87.firebasestorage.app",
  messagingSenderId: "128805783906",
  appId: "1:128805783906:web:ae323d9b77b52bae26043b",
  measurementId: "G-ZC810R0LCP"
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

