"use client";

import React, { useState, useEffect } from "react";
import {
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  User,
} from "firebase/auth";
import { auth, getOrCreateUserProfile } from "@/lib/firebase";
import { LogOut, Loader2, Sparkles, User as UserIcon } from "lucide-react";
import Link from "next/link";

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [authInProgress, setAuthInProgress] = useState(false);
  const [credits, setCredits] = useState<number | null>(null);

  useEffect(() => {
    // Listen for Firebase auth state changes
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser && currentUser.email) {
        try {
          const profile = await getOrCreateUserProfile(
            currentUser.uid,
            currentUser.email
          );
          setCredits(profile.credits);
        } catch (err) {
          console.warn("Could not fetch user profile from Firestore:", err);
        }
      } else {
        setCredits(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    try {
      setAuthInProgress(true);
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });
      const result = await signInWithPopup(auth, provider);

      if (result.user && result.user.email) {
        const profile = await getOrCreateUserProfile(
          result.user.uid,
          result.user.email
        );
        setCredits(profile.credits);
      }
    } catch (error: any) {
      if (error.code !== "auth/popup-closed-by-user") {
        console.error("Google sign-in error:", error);
        alert(
          error.message ||
            "Unable to sign in with Google. Please ensure Google Auth is enabled in Firebase Console."
        );
      }
    } finally {
      setAuthInProgress(false);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setCredits(null);
    } catch (error) {
      console.error("Sign out error:", error);
    }
  };

  // Initial loading skeleton
  if (loading) {
    return (
      <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-400 text-xs">
        <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-400" />
        <span className="hidden sm:inline">Checking auth...</span>
      </div>
    );
  }

  // Logged In State
  if (user) {
    const displayName = user.displayName || user.email?.split("@")[0] || "User";

    return (
      <div className="flex items-center gap-2.5">
        <Link
          href="/welcome"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-semibold hover:bg-brand-500/20 transition"
          title="View account & credits"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{credits !== null ? `${credits} Credits` : "Account"}</span>
        </Link>

        {/* User Profile Pill */}
        <div className="flex items-center gap-2 pl-1.5 pr-2 py-1 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-inner">
          {user.photoURL ? (
            <img
              src={user.photoURL}
              alt={displayName}
              className="w-7 h-7 rounded-full object-cover border border-brand-400/50"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-bold">
              <UserIcon className="w-3.5 h-3.5" />
            </div>
          )}

          <span className="text-xs font-bold text-slate-200 hidden md:inline max-w-[120px] truncate">
            {displayName}
          </span>

          {/* Sign Out Button */}
          <button
            onClick={handleSignOut}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition text-xs font-medium ml-1"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </div>
    );
  }

  // Logged Out State: Google Sign In / Sign Up Button
  return (
    <button
      onClick={handleSignIn}
      disabled={authInProgress}
      className="inline-flex items-center gap-2 text-xs font-bold px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-slate-600 shadow-sm transition-all transform hover:-translate-y-0.5 disabled:opacity-60"
    >
      {authInProgress ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-400" />
          <span>Connecting...</span>
        </>
      ) : (
        <>
          {/* Google G Logo SVG */}
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Sign In / Sign Up</span>
        </>
      )}
    </button>
  );
}
