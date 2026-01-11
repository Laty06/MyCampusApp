// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getStorage } from 'firebase/storage';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCeCncpS5a0uRJtvnXweh_aGD0FMjUKpwQ",
  authDomain: "mycampussapp-54ed7.firebaseapp.com",
  projectId: "mycampussapp-54ed7",
  storageBucket: "mycampussapp-54ed7.firebasestorage.app",
  messagingSenderId: "784791158888",
  appId: "1:784791158888:web:a26a1b5d417992c7e17bdd"
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);
export const storage = getStorage(app);