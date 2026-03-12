"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { doc, setDoc, serverTimestamp } from "firebase/firestore"
import { auth, db } from "@/lib/firebase"

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const planId = searchParams.get("planId")

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      const user = userCredential.user

      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        planId: planId || null,
        role: "member",
        createdAt: serverTimestamp(),
      })

      router.push("/member")
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-gray-900 border border-gray-800 rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-extrabold text-white text-center">
          BODY<span className="text-red-600">GYM</span>
        </h1>

        <p className="text-gray-400 text-center mt-2 mb-8">
          Start your transformation today
        </p>

        {planId && (
          <div className="mb-4 text-center">
            <p className="text-sm text-gray-400">Selected Plan</p>
            <p className="text-red-600 font-semibold">{planId}</p>
          </div>
        )}

        {error && (
          <p className="bg-red-900/40 text-red-400 text-sm p-3 rounded mb-4">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600"
          />

          <input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600"
          />

          <button
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 transition text-white font-bold py-3 rounded-lg"
          >
            {loading ? "Creating Account..." : "Join BodyGym"}
          </button>
        </form>

        <p className="text-xs text-gray-500 text-center mt-6">
          By signing up, you agree to our Terms & Conditions
        </p>
      </div>
    </div>
  )
}
