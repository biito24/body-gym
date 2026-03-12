"use client"

import { useEffect, useState } from "react"
import { collection, onSnapshot, query } from "firebase/firestore"
import { db } from "@/lib/firebase"

import Image from "next/image"
import mario from "../images/mario.jpg"
import chun_li from "../images/chun-li.jpg"
import yoshi from "../images/yoshi.jpg"
import ninja from "../images/ninja.jpg"

const trainerImages = [mario, chun_li, yoshi, ninja]

interface Trainer {
  id: string
  name: string
  specialty: string
  image?: string
  socials?: {
    twitter?: string
    facebook?: string
    instagram?: string
  }
}

export default function Trainers() {
  const [trainers, setTrainers] = useState<Trainer[]>([])

  useEffect(() => {
    const q = query(collection(db, "trainers"))

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Trainer[]

      setTrainers(data)
    })

    return () => unsubscribe()
  }, [])

  return (
    <section className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-4">Meet Our Trainers</h2>
        <p className="text-gray-400 mb-12">
          Our certified trainers are here to guide you to your fitness goals.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer, index) => (
            <div
              key={trainer.id}
              className="bg-black border border-gray-800 rounded-xl overflow-hidden hover:scale-105 transition-transform"
            >
              <Image
                src={trainerImages[index % trainerImages.length]}
                alt={trainer.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-1">{trainer.name}</h3>
                <p className="text-gray-400 text-sm mb-4">
                  {trainer.specialty}
                </p>

                <div className="flex space-x-3 justify-center">
                  {trainer.socials?.twitter && <a className="hover:text-red-600">🐦</a>}
                  {trainer.socials?.facebook && <a className="hover:text-red-600">📘</a>}
                  {trainer.socials?.instagram && <a className="hover:text-red-600">📸</a>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {trainers.length === 0 && (
          <p className="text-gray-500 mt-10">No trainers found</p>
        )}
      </div>
    </section>
  )
}
