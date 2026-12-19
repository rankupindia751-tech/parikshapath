import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyDAO337s0ef0qLxNZh8guJ7Sa0AEm_W_w0',
  authDomain: 'pariksha-path-mocktest-app.firebaseapp.com',
  projectId: 'pariksha-path-mocktest-app',
  storageBucket: 'pariksha-path-mocktest-app.firebasestorage.app',
  messagingSenderId: '475131650536',
  appId: '1:475131650536:web:d7136dcf2a8550af11c45d',
  measurementId: 'G-01SH6626CG',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const initAnalytics = async () => {
  try {
    if (await isSupported()) return getAnalytics(app);
  } catch {}
  return null;
};
