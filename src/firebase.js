import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBHTxJMZoV7FFVHP-NQN17O1PtWmruOXeA",
  authDomain: "gigsuraksha.firebaseapp.com",
  projectId: "gigsuraksha",
  storageBucket: "gigsuraksha.appspot.com",
  messagingSenderId: "6336453023",
  appId: "1:6336453023:web:bcfb770c834c59ade845aa"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);