import { initializeApp, getApps } from 'firebase/app';
import { initializeAuth, getAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhwjvOK0s4_oCmcNDfAo0hjLP0NGnA74Y",
  authDomain: "advproject-1bb93.firebaseapp.com",
  projectId: "advproject-1bb93",
  storageBucket: "advproject-1bb93.firebasestorage.app",
  messagingSenderId: "530862665091",
  appId: "1:530862665091:web:ec54352a280a33876e5ab6",
  measurementId: "G-V97Y99PGFR"
};

// Initialize Firebase (only if not already initialized)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firebase Authentication with AsyncStorage persistence for React Native
let auth;
try {
  // Try to initialize auth with AsyncStorage persistence
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} catch (error) {
  // If auth is already initialized or there's an error, get the existing instance
  console.log('Auth initialization note:', error.message);
  auth = getAuth(app);
}

// Initialize Cloud Firestore and get a reference to the service
let db;
try {
  db = getFirestore(app);
  console.log('Firestore initialized successfully');
} catch (error) {
  console.error('Error initializing Firestore:', error);
  throw error;
}

export { db, auth };
export default app;