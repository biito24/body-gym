"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, query, orderBy, doc, deleteDoc } from "firebase/firestore";

interface Member {
  id: string;
  name: string;
  email: string;
  membership: string;
  joined: string;
}

export default function DashboardMembers() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  // Delete popup state
  const [openDelete, setOpenDelete] = useState(false);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  useEffect(() => {
    const q = query(collection(db, "members"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => {
        const d = doc.data() as any;
        return {
          id: doc.id,
          name: d.name,
          email: d.email,
          membership: d.membership,
          joined: d.createdAt?.toDate().toISOString().split("T")[0] || "",
        };
      });
      setMembers(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Handle delete
  const handleDelete = async () => {
    if (!selectedMember) return;
    await deleteDoc(doc(db, "members", selectedMember.id));
    setOpenDelete(false);
    setSelectedMember(null);
  };

  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      {/* Header */}
      <div className="mb-8 mt-16">
        <h1 className="text-3xl font-extrabold mb-2">Members Dashboard</h1>
        <p className="text-gray-400">
          Manage all registered members of Body GYM.
        </p>
      </div>

      {/* Add New Member Button */}
      <div className="mb-6">
        <Link
          href="/dashboard/member/create"
          className="px-6 py-2 bg-red-600 rounded hover:bg-red-700 transition"
        >
          + Add New Member
        </Link>
      </div>

      {/* Members Table */}
      <div className="overflow-x-auto bg-gray-800 rounded-xl shadow">
        {loading ? (
          <p className="p-6 text-gray-400">Loading members...</p>
        ) : members.length === 0 ? (
          <p className="p-6 text-gray-400">No members found.</p>
        ) : (
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr className="text-left">
                <th className="px-6 py-3 text-gray-300 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-gray-300 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-gray-300 uppercase tracking-wider">Membership</th>
                <th className="px-6 py-3 text-gray-300 uppercase tracking-wider">Joined</th>
                <th className="px-6 py-3 text-gray-300 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {members.map((member) => (
                <tr key={member.id} className="hover:bg-gray-700 transition">
                  <td className="px-6 py-4">{member.name}</td>
                  <td className="px-6 py-4">{member.email}</td>
                  <td className="px-6 py-4">{member.membership}</td>
                  <td className="px-6 py-4">{member.joined}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <Link
                      href={`/dashboard/member/edit/${member.id}`}
                      className="px-3 py-1 bg-yellow-600 rounded hover:bg-yellow-700 transition text-white text-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        setSelectedMember(member);
                        setOpenDelete(true);
                      }}
                      className="px-3 py-1 bg-red-600 rounded hover:bg-red-700 transition text-white text-sm"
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

      {/* Delete Confirmation Modal */}
      {openDelete && selectedMember && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 w-full max-w-md">
            <h2 className="text-xl font-bold mb-2">Delete Member</h2>
            <p className="text-gray-400 mb-6">
              Are you sure you want to delete{" "}
              <span className="text-white font-semibold">{selectedMember.name}</span>?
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
