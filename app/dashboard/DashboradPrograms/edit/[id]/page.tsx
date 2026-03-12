"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

interface Program {
  title: string;
  description: string;
  duration: string;
  price: string;
}

export default function EditProgram() {
  const router = useRouter();
  const { id } = useParams();

  const [program, setProgram] = useState<Program>({
    title: "",
    description: "",
    duration: "",
    price: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // 🔹 Fetch program by ID
  useEffect(() => {
    const fetchProgram = async () => {
      try {
        const docRef = doc(db, "programs", id as string);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProgram(docSnap.data() as Program);
        } else {
          alert("Program not found");
          router.push("/dashboard/DashboardPrograms");
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProgram();
  }, [id, router]);

  // 🔹 Update program
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await updateDoc(doc(db, "programs", id as string), {
        ...program,
      });

      router.push("/dashboard/DashboradPrograms");
    } catch (error: any) {
      alert("Failed to update program: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-white p-8">Loading program...</p>;
  }

  return (
    <section className="bg-black text-white min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-8 text-center">
          Edit Program
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            value={program.title}
            onChange={(e) =>
              setProgram({ ...program, title: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <textarea
            value={program.description}
            onChange={(e) =>
              setProgram({ ...program, description: e.target.value })
            }
            rows={4}
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="text"
            value={program.duration}
            onChange={(e) =>
              setProgram({ ...program, duration: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="text"
            value={program.price}
            onChange={(e) =>
              setProgram({ ...program, price: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <button
            type="submit"
            disabled={saving}
            className="bg-red-600 hover:bg-red-700 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            {saving ? "Saving..." : "Update Program"}
          </button>
        </form>
      </div>
    </section>
  );
}
