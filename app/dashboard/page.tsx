"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export default function DashboardPage() {
  const [stats, setStats] = useState({
    members: 0,
    programs: 0,
    trainers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // Fetch members count
        const membersSnap = await getDocs(collection(db, "members"));
        const membersCount = membersSnap.size;

        // Fetch programs count
        const programsSnap = await getDocs(collection(db, "programs"));
        const programsCount = programsSnap.size;

        // Fetch trainers count
        const trainersSnap = await getDocs(collection(db, "trainers"));
        const trainersCount = trainersSnap.size;

        setStats({
          members: membersCount,
          programs: programsCount,
          trainers: trainersCount,
        });
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      {/* Welcome Header */}
      <div className="mb-8 mt-16">
        <h1 className="text-3xl font-extrabold mb-2">Welcome Back, Admin!</h1>
        <p className="text-gray-400">
          Here's a quick overview of your gym data.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3 mb-12">
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Members</h3>
          <p className="text-4xl font-bold text-red-600">
            {loading ? "..." : stats.members}
          </p>
          <p className="text-gray-400 mt-2">Active Members</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Programs</h3>
          <p className="text-4xl font-bold text-red-600">
            {loading ? "..." : stats.programs}
          </p>
          <p className="text-gray-400 mt-2">Available Programs</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition">
          <h3 className="text-xl font-semibold mb-2">Trainers</h3>
          <p className="text-4xl font-bold text-red-600">
            {loading ? "..." : stats.trainers}
          </p>
          <p className="text-gray-400 mt-2">Certified Trainers</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-extrabold mb-4">Quick Actions</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <a
            href="/dashboard/member"
            className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition flex flex-col items-center justify-center text-center"
          >
            <span className="text-red-600 text-3xl mb-2">👥</span>
            <h3 className="font-semibold text-lg">Manage Members</h3>
          </a>
          <a
            href="/dashboard/programs"
            className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition flex flex-col items-center justify-center text-center"
          >
            <span className="text-red-600 text-3xl mb-2">🏋️</span>
            <h3 className="font-semibold text-lg">Manage Programs</h3>
          </a>
          <a
            href="/dashboard/trainers"
            className="bg-gray-800 p-6 rounded-xl shadow hover:scale-105 transition flex flex-col items-center justify-center text-center"
          >
            <span className="text-red-600 text-3xl mb-2">💪</span>
            <h3 className="font-semibold text-lg">Manage Trainers</h3>
          </a>
        </div>
      </div>
    </div>
  );
}
