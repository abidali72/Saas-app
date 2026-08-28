import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCod7H5m7gd5XCXJObgtVxb7eG1pDomXKk",
  authDomain: "all-in-one-c9a96.firebaseapp.com",
  projectId: "all-in-one-c9a96",
  storageBucket: "all-in-one-c9a96.firebasestorage.app",
  messagingSenderId: "294755501224",
  appId: "1:294755501224:web:0a7c5ef923803c70116e9d",
  measurementId: "G-RGBW5DBM00",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

let analytics: ReturnType<typeof getAnalytics> | null = null;

if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  });
}

export const clientAuth = getAuth(app);
export { app, analytics };
