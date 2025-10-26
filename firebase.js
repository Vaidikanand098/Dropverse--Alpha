import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getDatabase, ref, set, push, onValue } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyACPIrn3aQcu1dpiQfFPYsi7dAmjvgxTRc",
  authDomain: "dropverse-alpha.firebaseapp.com",
  projectId: "dropverse-alpha",
  storageBucket: "dropverse-alpha.firebasestorage.app",
  messagingSenderId: "547734502181",
  appId: "1:547734502181:web:367be83ec365841811b8cc",
  measurementId: "G-E1296PC5P0"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
