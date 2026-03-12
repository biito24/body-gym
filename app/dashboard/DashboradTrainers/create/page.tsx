"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, addDoc, Timestamp } from "firebase/firestore";

interface Trainer {
  name: string;
  specialty: string;
  email: string;
  phone: string;
}

export default function AddTrainer() {
  const [trainer, setTrainer] = useState<Trainer>({
    name: "",
    specialty: "",
    email: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter(); // 🔹 router

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "trainers"), {
        ...trainer,
        createdAt: Timestamp.now(),
      });

      // 🔹 redirect after success
      router.push("/dashboard/DashboradTrainers");
    } catch (error: any) {
      console.error("Error adding trainer:", error.message);
      alert("Failed to add trainer: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4 text-center">
          Add New Trainer
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Fill in the details below to add a new trainer to Body GYM.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            placeholder="Trainer Name"
            value={trainer.name}
            onChange={(e) =>
              setTrainer({ ...trainer, name: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="text"
            placeholder="Specialty (e.g., Yoga, Cardio)"
            value={trainer.specialty}
            onChange={(e) =>
              setTrainer({ ...trainer, specialty: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={trainer.email}
            onChange={(e) =>
              setTrainer({ ...trainer, email: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={trainer.phone}
            onChange={(e) =>
              setTrainer({ ...trainer, phone: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold transition disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Trainer"}
          </button>
        </form>
      </div>
    </section>
  );
}
