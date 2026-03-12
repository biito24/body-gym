"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";

interface Member {
  email: string;
  planId: string | null;
  role: string;
}

export default function MemberPage() {
  const router = useRouter();
  const [member, setMember] = useState<Member | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/signup");
        return;
      }

      const docRef = doc(db, "users", user.uid);
      const snap = await getDoc(docRef);

      if (!snap.exists()) {
        await signOut(auth);
        router.push("/signup");
        return;
      }

      setMember(snap.data() as Member);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const handleLogout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-gray-400">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-extrabold">
              Welcome to <span className="text-red-600">BodyGym</span>
            </h1>
            <p className="text-gray-400 mt-2">
              Train hard. Stay consistent. Become stronger.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="bg-gray-800 hover:bg-gray-700 px-5 py-2 rounded-lg text-sm"
          >
            Logout
          </button>
        </div>

        {/* Member Card */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Your Membership</h2>
            <p className="text-gray-400 mb-2">
              <span className="text-white font-semibold">Email:</span>{" "}
              {member?.email}
            </p>
            <p className="text-gray-400 mb-2">
              <span className="text-white font-semibold">Plan:</span>{" "}
              {member?.planId ?? "No plan selected"}
            </p>
            <p className="text-gray-400">
              <span className="text-white font-semibold">Status:</span>{" "}
              Active 💪
            </p>
          </div>

          {/* Motivation Card */}
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
            <h2 className="text-2xl font-bold mb-4">Today’s Focus</h2>
            <ul className="space-y-3 text-gray-300">
              <li>🔥 Strength training</li>
              <li>🥗 Nutrition discipline</li>
              <li>💧 Stay hydrated</li>
              <li>🛌 Recovery & sleep</li>
            </ul>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="font-semibold mb-2">Programs</h3>
            <p className="text-gray-400 text-sm">
              Explore workout programs
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="font-semibold mb-2">Trainers</h3>
            <p className="text-gray-400 text-sm">
              Meet our certified trainers
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 text-center">
            <h3 className="font-semibold mb-2">Progress</h3>
            <p className="text-gray-400 text-sm">
              Track your fitness journey
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
