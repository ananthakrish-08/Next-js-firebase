// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyDLW4D5RU2cY0e0i9eRyA9M98Wy5Mx2s0A",
  authDomain: "counter-64568.firebaseapp.com",
  projectId: "counter-64568",
  storageBucket: "counter-64568.firebasestorage.app",
  messagingSenderId: "489771484264",
  appId: "1:489771484264:web:206e61778901b8fc54e7dd",
  measurementId: "G-X4R9F1HZQZ"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;