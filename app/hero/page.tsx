export default function Hero() {
  return (
    <section className="relative bg-black text-white min-h-screen flex items-center justify-center">
      
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/70"></div>
      
      <div className="relative z-10 max-w-4xl text-center px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          BODY <span className="text-red-600">GYM</span>
        </h1>
        <p className="text-lg md:text-2xl text-gray-300 mb-8">
          Train hard. Stay strong. Achieve your fitness goals with us.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="/signup"
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
          >
            Join Now
          </a>
          <a
            href="/progarams"
            className="px-6 py-3 border border-red-600 text-red-600 rounded-lg font-semibold hover:bg-red-600 hover:text-white transition"
          >
            View Programs
          </a>
        </div>
      </div>

      {/* Optional: background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/gym-bg.jpg')" }}
      ></div>
    </section>
  )
}
