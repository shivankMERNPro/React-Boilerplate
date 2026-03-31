import { Link } from "react-router-dom";
import { Typography } from "@mui/material";
import PageContainer from "../common/PageContainer";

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
    <PageContainer>
      {/* ── Profile Header Card ── */}
      <div className="relative rounded-3xl overflow-hidden border border-theme bg-theme-surface backdrop-blur-xl mb-8 shadow-sm">
        {/* Cover gradient */}
        <div className="h-36 bg-gradient-to-br from-indigo-100 via-violet-50 to-white dark:from-indigo-900/60 dark:via-violet-900/40 dark:to-[#0c111f] relative">
          <div className="absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(circle at 20% 60%, var(--color-primary) 0%, transparent 50%), radial-gradient(circle at 80% 40%, var(--color-secondary) 0%, transparent 50%)" }} />
        </div>

        <div className="px-8 pb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5 -mt-12 mb-6">
            {/* Avatar */}
            <div className="relative">
              <img
                src={user?.avatar || `https://ui-avatars.com/api/?name=User&background=4f46e5&color=fff&size=128`}
                alt={`${user?.name || "User"} avatar`}
                className="w-24 h-24 rounded-2xl border-4 border-theme-surface object-cover shadow-xl"
              />
              <span className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-theme-surface" />
            </div>

            {/* Name + meta */}
            <div className="flex-1">
              <Typography variant="h5" className="font-bold" color="text.primary">
                {user?.name || "Guest User"}
              </Typography>
              <Typography variant="body2" color="text.secondary" className="mt-0.5">
                {user?.email || "—"}
              </Typography>
            </div>

            {/* Logout button */}
            <button
              id="profile-btn-logout"
              onClick={logout}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-red-500 border border-red-500/20 hover:bg-red-500/5 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>

          {/* Stats Row */}
          <div className="flex flex-wrap gap-6 pt-5 border-t border-theme">
            {stats.map(({ label, value }) => (
              <div key={label}>
                <Typography variant="overline" color="text.secondary" className="font-bold tracking-widest">
                  {label}
                </Typography>
                <Typography variant="body2" color="text.primary" className="font-semibold capitalize">
                  {value}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Grid: Info + Menu ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Personal Info */}
        <div className="lg:col-span-1 rounded-3xl border border-theme bg-theme-surface p-8 shadow-sm">
          <Typography variant="h6" className="font-bold mb-8 uppercase text-xs tracking-[0.2em]" color="text.secondary">
            Personal Info
          </Typography>
          <ul className="space-y-6">
            {[
              { label: "Full Name", value: user?.name },
              { label: "Email", value: user?.email },
              { label: "User ID", value: user?.id },
              { label: "Role", value: user?.role },
            ].map(({ label, value }) => (
              <li key={label} className="flex flex-col">
                <Typography variant="caption" color="text.secondary" className="mb-1 font-medium">
                  {label}
                </Typography>
                <Typography variant="body2" color="text.primary" className="font-bold truncate">
                  {value || "—"}
                </Typography>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Actions Menu */}
        <div className="lg:col-span-2 rounded-3xl border border-theme bg-theme-surface p-8 shadow-sm">
          <Typography variant="h6" className="font-bold mb-8 uppercase text-xs tracking-[0.2em]" color="text.secondary">
            Quick Actions
          </Typography>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {menuItems.map(({ icon, label, desc }) => (
              <button
                key={label}
                id={`profile-action-${label.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-left p-6 rounded-2xl border border-theme bg-theme-surface hover:bg-primary/5 transition-all duration-300 group shadow-sm hover:shadow-md"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300 transform origin-left">{icon}</div>
                <Typography variant="body1" className="font-bold group-hover:text-primary transition-colors mb-1">
                  {label}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {desc}
                </Typography>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Home */}
      <div className="mt-8 text-center pb-8 border-t border-theme pt-8">
        <Link to="/" className="text-sm font-semibold text-app-text-secondary hover:text-primary transition-colors flex items-center justify-center gap-2">
          <span>←</span> Back to Home
        </Link>
      </div>
    </PageContainer>
  );
}
