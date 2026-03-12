export default function DashboardSettings() {
  return (
    <div className="bg-gray-900 min-h-screen text-white p-8">
      {/* Header */}
      <div className="mb-8 mt-16">
        <h1 className="text-3xl font-extrabold mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account and gym configurations.</p>
      </div>

      <div className="grid gap-12 md:grid-cols-2">
        {/* Profile Settings */}
        <div className="bg-gray-800 p-8 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Profile Settings</h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            />
            <button className="mt-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition">
              Update Profile
            </button>
          </form>
        </div>

        {/* Security / Password Settings */}
        <div className="bg-gray-800 p-8 rounded-xl shadow">
          <h2 className="text-2xl font-semibold mb-4">Security Settings</h2>
          <form className="flex flex-col gap-4">
            <input
              type="password"
              placeholder="Current Password"
              className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            />
            <input
              type="password"
              placeholder="New Password"
              className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            />
            <input
              type="password"
              placeholder="Confirm New Password"
              className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
            />
            <button className="mt-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition">
              Change Password
            </button>
          </form>
        </div>
      </div>

      {/* Gym Settings */}
      <div className="mt-12 bg-gray-800 p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-4">Gym Settings</h2>
        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Gym Name"
            className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
          />
          <input
            type="text"
            placeholder="Gym Address"
            className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
          />
          <input
            type="text"
            placeholder="Contact Phone"
            className="px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-white placeholder-gray-400 focus:outline-none focus:border-red-600"
          />
          <button className="mt-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg font-semibold transition">
            Update Gym Info
          </button>
        </form>
      </div>
    </div>
  )
}
