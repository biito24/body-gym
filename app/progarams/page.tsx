"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

interface Program {
  id: string; // Firestore doc id
  title: string;
  description: string;
  duration: string;
  price: string;
}

export default function Programs() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "programs"), orderBy("title", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => {
        const d = doc.data() as Omit<Program, "id">;
        return {
          id: doc.id,
          ...d,
        };
      });
      setPrograms(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Our Programs</h2>
        <p className="text-gray-300 mb-12">
          Choose the program that fits your fitness goals. Train with our expert coaches.
        </p>

        {loading ? (
          <p className="text-gray-400">Loading programs...</p>
        ) : programs.length === 0 ? (
          <p className="text-gray-400">No programs found.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((program) => (
              <div
                key={program.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 flex flex-col justify-between hover:scale-105 transition-transform"
              >
                <h3 className="text-2xl font-semibold mb-2">{program.title}</h3>
                <p className="text-gray-400 mb-4 flex-1">{program.description}</p>
                <div className="flex justify-between items-center mt-4">
                  <span className="text-sm text-gray-500">{program.duration}</span>
                  <span className="font-bold text-red-600">$ {program.price}</span>
                </div>
                <a
                  href="/signup"
                  className="mt-6 block text-center bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition"
                >
                  Join Now
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
