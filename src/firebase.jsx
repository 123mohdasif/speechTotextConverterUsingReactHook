// firebase.jsx
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDVX4zRGbo2LWldAYDu_Grjkzt6ST5WAa0",
  authDomain: "voicerecognition-a7c7d.firebaseapp.com",
  projectId: "voicerecognition-a7c7d",
  storageBucket: "voicerecognition-a7c7d.appspot.com",
  messagingSenderId: "759866184495",
  appId: "1:759866184495:web:7c0651bf999e3c49c047da"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
