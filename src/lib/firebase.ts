import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  increment,
  serverTimestamp,
} from "firebase/firestore";

// Firebase Client Configuration with environment variables and safe dev defaults
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyMockKeyForDevOnly_RAMIQ_2026",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "ramiq-in.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "ramiq-in",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "ramiq-in.appspot.com",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:123456789012:web:abcdef123456",
};

// Singleton pattern to prevent re-initializing in Next.js Fast Refresh
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);
export const db = getFirestore(app);

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  credits: number;
  plan: "free" | "starter" | "growth" | "agency" | "pro";
  welcomeClaimed: boolean;
  createdAt?: any;
  updatedAt?: any;
}

/**
 * Fetch or initialize a user profile record in Firestore
 */
export async function getOrCreateUserProfile(uid: string, email: string): Promise<UserProfile> {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);

  if (snap.exists()) {
    return snap.data() as UserProfile;
  }

  const defaultProfile: UserProfile = {
    uid,
    email,
    credits: 25, // default free tier credits
    plan: "free",
    welcomeClaimed: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(userRef, defaultProfile);
  return defaultProfile;
}

/**
 * Redeem the post-install welcome credits (50 extra bonus credits)
 */
export async function claimWelcomeCredits(uid: string): Promise<{ success: boolean; newCredits: number }> {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);

  if (!snap.exists()) {
    throw new Error("User does not exist.");
  }

  const data = snap.data() as UserProfile;
  if (data.welcomeClaimed) {
    return { success: false, newCredits: data.credits };
  }

  const bonusAmount = 50;
  await updateDoc(userRef, {
    credits: increment(bonusAmount),
    welcomeClaimed: true,
    updatedAt: serverTimestamp(),
  });

  return { success: true, newCredits: (data.credits || 0) + bonusAmount };
}

/**
 * Deduct a credit when generating an outreach draft
 */
export async function deductCredit(uid: string): Promise<boolean> {
  const userRef = doc(db, "users", uid);
  const snap = await getDoc(userRef);
  if (!snap.exists()) return false;

  const current = (snap.data() as UserProfile).credits || 0;
  if (current <= 0) return false;

  await updateDoc(userRef, {
    credits: increment(-1),
    updatedAt: serverTimestamp(),
  });
  return true;
}

export default app;
