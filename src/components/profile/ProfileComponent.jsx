import { Link } from "react-router-dom";

// ─────────────────────────────────────────────
// Profile UI Component
// ─────────────────────────────────────────────
export default function ProfileComponent({ user, logout }) {
  const stats = [
    { label: "Role", value: user?.role || "user" },
    { label: "Member Since", value: user?.joinedAt ? new Date(user.joinedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" }) : "—" },
    { label: "Status", value: "Active" },
  ];

  const menuItems = [
    { icon: "⚙️", label: "Account Settings", desc: "Manage your account preferences" },
    { icon: "🔔", label: "Notifications", desc: "Configure notification settings" },
    { icon: "🔒", label: "Security", desc: "Password and 2FA settings" },
    { icon: "📄", label: "Billing", desc: "Manage your subscription plan" },
  ];

  return (
    <div className="flex-grow text-white">
      {/* Background glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-indigo-600/5 blur-[150px] pointer-events-none" />

      <div className="container mx-auto max-w-5xl px-6 pb-24">
        {/* ── Profile Header Card ── */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/[0.02] backdrop-blur-xl mb-8">
          {/* Cover gradient */}
          <div className="h-36 bg-gradient-to-br from-indigo-900/60 via-violet-900/40 to-[#0c111f] relative">
            <div className="absolute inset-0 opacity-30"
              style={{ backgroundImage: "radial-gradient(circle at 20% 60%, #4f46e5 0%, transparent 50%), radial-gradient(circle at 80% 40%, #7c3aed 0%, transparent 50%)" }} />
          </div>

          <div className="px-8 pb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-12 mb-6">
              {/* Avatar */}
              <div className="relative">
                <img
                  src={user?.avatar || `https://ui-avatars.com/api/?name=User&background=4f46e5&color=fff&size=128`}
                  alt={`${user?.name || "User"} avatar`}
                  className="w-24 h-24 rounded-2xl border-4 border-[#0c111f] object-cover shadow-xl"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#0c111f]" />
              </div>

              {/* Name + meta */}
              <div className="flex-1">
                <h1 className="text-2xl font-bold text-white">{user?.name || "Guest User"}</h1>
                <p className="text-slate-400 text-sm mt-0.5">{user?.email || "—"}</p>
              </div>

              {/* Logout button */}
              <button
                id="profile-btn-logout"
                onClick={logout}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-red-400 border border-red-500/30 hover:bg-red-500/10 hover:border-red-500/60 transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Logout
              </button>
            </div>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 pt-5 border-t border-white/5">
              {stats.map(({ label, value }) => (
                <div key={label}>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="text-sm font-semibold text-white capitalize">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Grid: Info + Menu ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Personal Info */}
          <div className="lg:col-span-1 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-5">Personal Info</h2>
            <ul className="space-y-4">
              {[
                { label: "Full Name", value: user?.name },
                { label: "Email", value: user?.email },
                { label: "User ID", value: user?.id },
                { label: "Role", value: user?.role },
              ].map(({ label, value }) => (
                <li key={label} className="flex flex-col">
                  <span className="text-xs text-slate-500 mb-0.5">{label}</span>
                  <span className="text-sm text-slate-200 font-medium truncate">{value || "—"}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions Menu */}
          <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
            <h2 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-5">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {menuItems.map(({ icon, label, desc }) => (
                <button
                  key={label}
                  id={`profile-action-${label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-left p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/10 transition-all duration-200 group"
                >
                  <div className="text-2xl mb-2">{icon}</div>
                  <div className="text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">{label}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Link to="/" className="text-sm text-slate-500 hover:text-indigo-400 transition-colors">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
