"use client";

import { useState } from "react";
import { db } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { collection, addDoc, Timestamp } from "firebase/firestore";

interface Program {
  title: string;
  description: string;
  duration: string;
  price: string;
}

export default function AddProgram() {
  const [program, setProgram] = useState<Program>({
    title: "",
    description: "",
    duration: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Save to Firestore
      await addDoc(collection(db, "programs"), {
        ...program,
        createdAt: Timestamp.now(),
      });

      // Reset form
      setProgram({ title: "", description: "", duration: "", price: "" });
      router.push("/dashboard/DashboradPrograms");
    } catch (error: any) {
      console.error("Error adding program:", error.message);
      alert("Failed to add program: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4 text-center">Add New Program</h2>
        <p className="text-gray-400 text-center mb-12">
          Fill in the details below to create a new fitness program.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            placeholder="Program Title"
            value={program.title}
            onChange={(e) => setProgram({ ...program, title: e.target.value })}
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            required
          />
          <textarea
            placeholder="Program Description"
            value={program.description}
            onChange={(e) => setProgram({ ...program, description: e.target.value })}
            rows={4}
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            required
          ></textarea>
          <input
            type="text"
            placeholder="Duration (e.g., 12 Weeks)"
            value={program.duration}
            onChange={(e) => setProgram({ ...program, duration: e.target.value })}
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            required
          />
          <input
            type="text"
            placeholder="Price (e.g., $199)"
            value={program.price}
            onChange={(e) => setProgram({ ...program, price: e.target.value })}
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Adding..." : "Add Program"}
          </button>
        </form>
      </div>
    </section>
  );
}
