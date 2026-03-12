"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { db } from "@/lib/firebase";
import { doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";

export default function EditMemberPage() {
  const router = useRouter();
  const params = useParams<{ id: string | string[] }>();

  const memberId = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const [member, setMember] = useState({
    name: "",
    email: "",
    membership: "",
    phone: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Fetch member data
  useEffect(() => {
    if (!memberId) return;

    const fetchMember = async () => {
      const docRef = doc(db, "members", memberId);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data();
        setMember({
          name: data.name || "",
          email: data.email || "",
          membership: data.membership || "",
          phone: data.phone || "",
        });
      }

      setLoading(false);
    };

    fetchMember();
  }, [memberId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberId) return;

    setSaving(true);

    try {
      const docRef = doc(db, "members", memberId);
      await updateDoc(docRef, {
        ...member,
        updatedAt: Timestamp.now(),
      });

      router.push("/dashboard/member");
    } catch (error) {
      console.error("Error updating member:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-white p-6">Loading member...</p>;
  }

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-extrabold mb-4 text-center">
          Edit Member
        </h2>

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
            disabled={saving}
            className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </section>
  );
}
