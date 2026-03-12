"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

export default function EditTrainerPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainer = async () => {
      const ref = doc(db, "trainers", id);
      const snap = await getDoc(ref);

      if (!snap.exists()) {
        router.push("/dashboard/DashboradTrainers");
        return;
      }

      const data = snap.data();
      setName(data.name);
      setSpecialty(data.specialty);
      setEmail(data.email);
      setLoading(false);
    };

    fetchTrainer();
  }, [id, router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();

    await updateDoc(doc(db, "trainers", id), {
      name,
      specialty,
      email,
      updatedAt: new Date(),
    });

    router.push("/dashboard/DashboradTrainers");
  };

  if (loading) {
    return <p className="text-gray-400 p-8">Loading trainer...</p>;
  }

  return (
    <section className="bg-black text-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4">                                          
      <h1 className="text-3xl font-bold mb-6">Edit Trainer</h1>

      <form
        onSubmit={handleUpdate}
        className="bg-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6"
      >
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Specialty</label>
          <input
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 rounded bg-gray-700 text-white"
            required
          />
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            className="px-6 py-2 bg-red-600 rounded hover:bg-red-700"
          >
            Update
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-600 rounded hover:bg-gray-700"
          >
            Cancel
          </button>
        </div>
      </form>
      </div>  
    </section>
  );
}
