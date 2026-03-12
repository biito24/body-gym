"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";

interface Plan {
  id: string; // Firestore doc id
  name: string;
  price: string;
  duration: string;
  features: string[];
}

export default function Pricing() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, "plans"), orderBy("name", "asc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => {
        const d = doc.data() as Omit<Plan, "id">;
        return {
          id: doc.id,
          ...d,
        };
      });
      setPlans(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Pricing Plans</h2>
        <p className="text-gray-300 mb-12">
          Choose the plan that fits your fitness goals and start your journey today.
        </p>

        {loading ? (
          <p className="text-gray-400">Loading plans...</p>
        ) : plans.length === 0 ? (
          <p className="text-gray-400">No plans available.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.id}
                className="bg-gray-900 border border-gray-800 rounded-xl p-8 flex flex-col justify-between hover:scale-105 transition-transform"
              >
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-gray-400 mb-4">{plan.duration}</p>
                <p className="text-4xl font-extrabold text-red-600 mb-6">$ {plan.price}</p>

                <ul className="mb-6 space-y-2 text-gray-300 text-left">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <span className="mr-2 text-red-600 font-bold">✔</span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="/signup"
                  className="mt-auto block text-center bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition"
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
