import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { initializeFirestore } from 'firebase/firestore';
import { getMessaging } from 'firebase/messaging';

// const firebaseConfig = {
//   apiKey: "AIzaSyDBnzvjG5uNYscN3zuvS2cnOxvwMWupvpQ",
//   // apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
//   authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
//   projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
//   storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId: import.meta.env.VITE_FIREBASE_APP_ID,
// };

const firebaseConfig = {
  apiKey: "AIzaSyDBnzvjG5uNYscN3zuvS2cnOxvwMWupvpQ",
  authDomain: "react-firebase-63df8.firebaseapp.com",
  projectId: "react-firebase-63df8",
  storageBucket: "react-firebase-63df8.firebasestorage.app",
  messagingSenderId: "1071205932545",
  appId: "1:1071205932545:web:4969ca5cb17b6634beea00",
};

const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
  useFetchStreams: false,
});
export const messaging = getMessaging(app);

export default app;

