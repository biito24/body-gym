"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { db } from "@/lib/firebase";
import { addDoc, collection, Timestamp } from "firebase/firestore";

export default function AddMember() {
  const router = useRouter();

  const [member, setMember] = useState({
    name: "",
    email: "",
    membership: "",
    phone: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addDoc(collection(db, "members"), {
        ...member,
        createdAt: Timestamp.now(),
      });

      // redirect after success
      router.push("/dashboard/member");
    } catch (error) {
      console.error("Error adding member:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4 text-center">
          Add New Member
        </h2>
        <p className="text-gray-400 text-center mb-12">
          Fill in the details below to register a new member at Body GYM.
        </p>

        <form
          onSubmit={handleSubmit}
          className="bg-gray-900 p-8 rounded-xl shadow-lg flex flex-col gap-6"
        >
          <input
            type="text"
            placeholder="Full Name"
            value={member.name}
            onChange={(e) =>
              setMember({ ...member, name: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={member.email}
            onChange={(e) =>
              setMember({ ...member, email: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="text"
            placeholder="Membership Type"
            value={member.membership}
            onChange={(e) =>
              setMember({ ...member, membership: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
            required
          />

          <input
            type="tel"
            placeholder="Phone Number"
            value={member.phone}
            onChange={(e) =>
              setMember({ ...member, phone: e.target.value })
            }
            className="px-4 py-3 rounded-lg bg-gray-800 border border-gray-700"
          />

          <button
            type="submit"
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {loading ? "Adding..." : "Add Member"}
          </button>
        </form>
      </div>
    </section>
  );
}
