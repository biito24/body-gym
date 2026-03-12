export default function Footer() {
  return (
    <footer className="bg-black border-t border-gray-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-extrabold text-white">
            BODY<span className="text-red-600">GYM</span>
          </h2>
          <p className="mt-4 text-sm">
            Train hard, stay strong, and achieve your fitness goals with Body GYM. Join our community today!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition">Home</a></li>
            <li><a href="/programs" className="hover:text-white transition">Programs</a></li>
            <li><a href="/trainers" className="hover:text-white transition">Trainers</a></li>
            <li><a href="/pricing" className="hover:text-white transition">Pricing</a></li>
            <li><a href="/contact" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact Us</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: <a href="mailto:biito778899@gmail.com" className="hover:text-white transition">biito778899@gmail.com</a></li>
            <li>Phone: <a href="tel:+885" className="hover:text-white transition">096 22 16 702</a></li>
            <li>Address: 123 Gym Street, Fitness Cambodia</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Telegram</a>
            <a href="#" className="hover:text-white transition">Tiktok</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-8 py-4 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} Body GYM. All rights reserved.
      </div>
    </footer>
  )
}
