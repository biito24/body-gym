import img from '../images/about.jpg'
import Image from 'next/image';

export default function About() {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        {/* Image */}
        <div>
          <Image
            src={img}
            alt="About Body GYM"
            className="rounded-xl shadow-lg object-cover w-full h-96"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="text-4xl font-extrabold mb-4">About Body GYM</h2>
          <p className="text-gray-300 mb-6">
            At Body GYM, we believe fitness is a lifestyle. Our mission is to help you
            achieve your goals through structured programs, expert trainers, and a
            supportive community.
          </p>
          <p className="text-gray-300 mb-6">
            Whether you’re building strength, improving endurance, or just starting your
            fitness journey, Body GYM provides the perfect environment to grow, stay
            motivated, and transform your body and mind.
          </p>
          <a
            href="/programs"
            className="inline-block px-6 py-3 bg-red-600 rounded-lg text-white font-semibold hover:bg-red-700 transition"
          >
            Explore Programs
          </a>
        </div>
      </div>
    </section>
  )
}
