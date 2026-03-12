"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  doc,
  deleteDoc,
} from "firebase/firestore";

interface Program {
  id: string;
  title: string;
  description: string;
  duration: string;
  price: string;
}

export default function DashboardPrograms() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔹 Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(
    null
  );

  useEffect(() => {
    const q = query(collection(db, "programs"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedPrograms = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Program[];
      setPrograms(fetchedPrograms);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 🔹 Open modal
  const openDeleteModal = (id: string) => {
    setSelectedProgramId(id);
    setShowModal(true);
  };

  // 🔹 Confirm delete
  const confirmDelete = async () => {
    if (!selectedProgramId) return;

    try {
      await deleteDoc(doc(db, "programs", selectedProgramId));
    } catch (error: any) {
      console.error("Delete error:", error.message);
    } finally {
      setShowModal(false);
      setSelectedProgramId(null);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      <div className="mb-8 mt-14">
        <h1 className="text-3xl font-extrabold mb-2">Programs Dashboard</h1>
        <p className="text-gray-400">
          Manage all the fitness programs available in Body GYM.
        </p>
      </div>

      {/* Add New Program Button */}
      <div className="mb-6">
        <Link
          href="/dashboard/DashboradPrograms/create"
          className="px-6 py-2 bg-red-600 rounded hover:bg-red-700 transition"
        >
          + Add New Program
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading programs...</p>
      ) : (
        <div className="overflow-x-auto bg-gray-800 rounded-xl shadow">
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-3 text-gray-300 uppercase">Title</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Description</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Duration</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Price</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {programs.map((program) => (
                <tr key={program.id} className="hover:bg-gray-700">
                  <td className="px-6 py-4">{program.title}</td>
                  <td className="px-6 py-4">{program.description}</td>
                  <td className="px-6 py-4">{program.duration}</td>
                  <td className="px-6 py-4">{program.price}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <Link
                      href={`/dashboard/DashboradPrograms/edit/${program.id}`}
                      className="px-3 py-1 bg-yellow-600 rounded hover:bg-yellow-700 text-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => openDeleteModal(program.id)}
                      className="px-3 py-1 bg-red-600 rounded hover:bg-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-xl p-6 w-full max-w-md shadow-lg">
            <h2 className="text-xl font-bold mb-4">
              Delete Program?
            </h2>
            <p className="text-gray-400 mb-6">
              This action cannot be undone. Are you sure you want to delete this
              program?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
