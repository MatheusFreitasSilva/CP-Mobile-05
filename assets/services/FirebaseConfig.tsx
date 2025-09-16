import { initializeApp } from "firebase/app";
import { getAuth, initializeAuth } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const { getReactNativePersistence } = require("firebase/auth") as any;

const firebaseConfig = {
  apiKey: "AIzaSyArItDbxkrXiXOPWp5CtPnKSQn8wAD93Vo",
  authDomain: "listatarefaplus.firebaseapp.com",
  projectId: "listatarefaplus",
  storageBucket: "listatarefaplus.firebasestorage.app",
  messagingSenderId: "1008355422857",
  appId: "1:1008355422857:web:d8225856286516bfd78c58"
};

const app  = initializeApp(firebaseConfig);

const auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage),
});

export { auth };
