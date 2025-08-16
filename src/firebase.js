import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'


const firebaseConfig = {
  apiKey: "AIzaSyBkrzPHIiFdRwgEZCAxtNxPEn0P3f2Y-2w",
  authDomain: "hijab-gallery-4fdaa.firebaseapp.com",
  projectId: "hijab-gallery-4fdaa",
  storageBucket: "hijab-gallery-4fdaa.firebasestorage.app",
  messagingSenderId: "709238275314",
  appId: "1:709238275314:web:ba6a91fbf72dc4fd0aa46b",
  measurementId: "G-CN7Q6CJ1HW"
};

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
