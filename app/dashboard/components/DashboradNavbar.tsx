"use client"

import { useState } from "react"
import Link from "next/link"

export default function DashboardNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="bg-black border-b border-gray-800 fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/dashboard" className="text-xl font-extrabold text-white">
          BODY<span className="text-red-600">GYM</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-gray-300">
          <Link href="/dashboard" className="hover:text-white transition">
            Dashboard
          </Link>
          <Link href="/dashboard/DashboradPrograms" className="hover:text-white transition">
            Programs
          </Link>
          <Link href="/dashboard/DashboradTrainers" className="hover:text-white transition">
            Trainers
          </Link>
          <Link href="/dashboard/member" className="hover:text-white transition">
            Members
          </Link>
          <Link href="/dashboard/setting" className="hover:text-white transition">
            Settings
          </Link>

          {/* Logout button */}
          <button className="ml-4 px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition">
            Logout
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="flex flex-col px-4 py-4 space-y-4 text-gray-300">
            <Link href="/dashboard" onClick={() => setOpen(false)} className="hover:text-white transition">
              Dashboard
            </Link>
            <Link href="/dashboard/DashboradPrograms" onClick={() => setOpen(false)} className="hover:text-white transition">
              Programs
            </Link>
            <Link href="/dashboard/DashboradTrainers" onClick={() => setOpen(false)} className="hover:text-white transition">
              Trainers
            </Link>
            <Link href="/dashboard/members" onClick={() => setOpen(false)} className="hover:text-white transition">
              Members
            </Link>
            <Link href="/dashboard/setting" onClick={() => setOpen(false)} className="hover:text-white transition">
              Settings
            </Link>
            <button
              onClick={() => setOpen(false)}
              className="px-4 py-2 bg-red-600 rounded hover:bg-red-700 transition text-white"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
