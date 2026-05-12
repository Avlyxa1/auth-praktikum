import { initializeApp } from "firebase/app";
import {
  getAuth,
  initializeAuth,
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyCd29bvvB-v8_fFJnoqJTqmanN0UsCxH5Q",
  authDomain: "pertemuan9-8e502.firebaseapp.com",
  projectId: "pertemuan9-8e502",
  storageBucket: "pertemuan9-8e502.firebasestorage.app",
  messagingSenderId: "942906002650",
  appId: "1:942906002650:web:9ab2e8a2f6a09bfcb429e3",
  measurementId: "G-SGEE91LB7X"
};
const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
