import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA2gmlNA4dV3SVflTjKSVsPo1OLWCdMSls",
  authDomain: "urbanthreadsstore-3c64c.firebaseapp.com",
  projectId: "urbanthreadsstore-3c64c",
  storageBucket: "urbanthreadsstore-3c64c.firebasestorage.app",
  messagingSenderId: "425573172173",
  appId: "1:425573172173:web:7573d33853528d70423a84"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };