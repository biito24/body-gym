"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  deleteDoc,
  doc,
} from "firebase/firestore";

interface Trainer {
  id: string;
  name: string;
  specialty: string;
  email: string;
}

export default function DashboardTrainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [loading, setLoading] = useState(true);

  const [openDelete, setOpenDelete] = useState(false);
  const [selectedTrainer, setSelectedTrainer] = useState<Trainer | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "trainers"),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data: Trainer[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<Trainer, "id">),
      }));

      setTrainers(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async () => {
    if (!selectedTrainer) return;

    await deleteDoc(doc(db, "trainers", selectedTrainer.id));
    setOpenDelete(false);
    setSelectedTrainer(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      {/* Header */}
      <div className="mb-8 mt-16">
        <h1 className="text-3xl font-extrabold mb-2">Trainers Dashboard</h1>
        <p className="text-gray-400">Manage all trainers at Body GYM.</p>
      </div>

      {/* Add New Trainer */}
      <div className="mb-6">
        <Link
          href="/dashboard/DashboradTrainers/create"
          className="px-6 py-2 bg-red-600 rounded hover:bg-red-700 transition"
        >
          + Add New Trainer
        </Link>
      </div>

      {/* Table */}
      <div className="overflow-x-auto bg-gray-800 rounded-xl shadow">
        {loading ? (
          <p className="p-6 text-gray-400">Loading trainers...</p>
        ) : trainers.length === 0 ? (
          <p className="p-6 text-gray-400">No trainers found.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-3 text-gray-300 uppercase">Name</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Specialty</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Email</th>
                <th className="px-6 py-3 text-gray-300 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {trainers.map((trainer) => (
                <tr key={trainer.id} className="hover:bg-gray-700 transition">
                  <td className="px-6 py-4">{trainer.name}</td>
                  <td className="px-6 py-4">{trainer.specialty}</td>
                  <td className="px-6 py-4">{trainer.email}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <Link
                      href={`/dashboard/DashboradTrainers/edit/${trainer.id}`}
                      className="px-3 py-1 bg-yellow-600 rounded text-sm hover:bg-yellow-700"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        setSelectedTrainer(trainer);
                        setOpenDelete(true);
                      }}
                      className="px-3 py-1 bg-red-600 rounded text-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Delete Modal */}
      {openDelete && selectedTrainer && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-2">Delete Trainer</h2>
            <p className="text-gray-400 mb-6">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">
                {selectedTrainer.name}
              </span>
              ?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setOpenDelete(false)}
                className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 bg-red-600 rounded hover:bg-red-700"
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
