import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeFirestore, getFirestore } from 'firebase/firestore';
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

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

let firestoreInstance;
try {
  firestoreInstance = initializeFirestore(app, {
    experimentalForceLongPolling: true,
    useFetchStreams: false,
  });
} catch {
  firestoreInstance = getFirestore(app);
}

export const db = firestoreInstance;
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const initAnalytics = async () => {
  try {
    if (await isSupported()) return getAnalytics(app);
  } catch {}
  return null;
};
