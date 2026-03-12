"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { onAuthStateChanged, signOut, User } from "firebase/auth"
import { auth } from "@/lib/firebase"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsub()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
    setOpen(false)
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/90 backdrop-blur border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="text-xl font-extrabold tracking-wide text-white">
          BODY<span className="text-red-600">GYM</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-white">Home</Link>
          <Link href="/about" className="text-gray-300 hover:text-white">About</Link>
          <Link href="/pricing" className="text-gray-300 hover:text-white">Pricing</Link>
          <Link href="/contact" className="text-gray-300 hover:text-white">Contact</Link>

          {!user ? (
            <Link
              href="/login"
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Join Now
            </Link>
          ) : (
            <div className="flex items-center gap-4">
              <span className="text-gray-300 text-sm">
                {user.displayName || user.email}
              </span>
              <button
                onClick={handleLogout}
                className="text-red-500 hover:underline"
              >
                Logout
              </button>
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-300 hover:text-white"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="flex flex-col px-4 py-4 space-y-4 text-sm">
            <Link href="/" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
              Home
            </Link>
            <Link href="/about" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
              About
            </Link>
            <Link href="/pricing" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
              Pricing
            </Link>
            <Link href="/contact" onClick={() => setOpen(false)} className="text-gray-300 hover:text-white">
              Contact
            </Link>

            {!user ? (
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="bg-red-600 text-white text-center py-2 rounded hover:bg-red-700"
              >
                Join Now
              </Link>
            ) : (
              <>
                <span className="text-gray-400 text-sm">
                  {user.displayName || user.email}
                </span>
                <button
                  onClick={handleLogout}
                  className="text-red-500 text-left"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
