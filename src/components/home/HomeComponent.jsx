import heroBanner from "../../assets/hero-banner.png";
import { Link } from "react-router-dom";
import { Typography } from "@mui/material";

// ─────────────────────────────────────────────
// Home Component — Pure UI
// ─────────────────────────────────────────────
export default function HomeComponent({ isAuthenticated }) {
  return (
    <div className="flex-grow text-gray-900 dark:text-white transition-colors duration-300">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px]" />
          <div className="absolute -bottom-20 -right-20 w-[500px] h-[500px] rounded-full bg-violet-600/5 dark:bg-violet-600/10 blur-[120px]" />
        </div>

        <div className="relative container mx-auto max-w-[1400px] px-6 pb-20 md:pb-28 flex flex-col lg:flex-row items-center gap-12">
          {/* ── Text Content ── */}
          <div className="flex-1 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-primary text-sm font-medium mb-6 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Production-Ready React Boilerplate
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight mb-6">
              Build Faster,{" "}
              <span className="bg-gradient-to-r from-primary via-indigo-500 to-secondary bg-clip-text text-transparent">
                Ship Smarter
              </span>
            </h1>

            <p className="text-lg text-app-text-secondary leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
              A premium React + Vite boilerplate with Redux Toolkit, React Query,
              Material UI, Tailwind CSS, and a full authentication flow.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {isAuthenticated ? (
                <Link
                  to="/profile"
                  id="hero-cta-profile"
                  className="px-8 py-3.5 rounded-xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 dark:hover:from-indigo-500 dark:hover:to-violet-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5"
                >
                  Go to Profile →
                </Link>
              ) : (
                <>
                  <Link
                    to="/auth?tab=signup"
                    id="hero-cta-signup"
                    className="px-8 py-3.5 rounded-xl text-base font-bold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 dark:hover:from-indigo-500 dark:hover:to-violet-500 shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/50 transition-all duration-300 hover:-translate-y-0.5"
                  >
                    Get Started — Free
                  </Link>
                  <Link
                    to="/auth"
                    id="hero-cta-signin"
                    className="px-8 py-3.5 rounded-xl text-base font-semibold text-gray-700 dark:text-slate-300 border border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 hover:border-gray-300 dark:hover:border-white/20 transition-all duration-300"
                  >
                    Sign In
                  </Link>
                </>
              )}
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 justify-center lg:justify-start mt-12">
              {[
                { value: "10+", label: "Integrations" },
                { value: "100%", label: "TypeScript Ready" },
                { value: "⚡ Vite", label: "Blazing Fast" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center">
                  <div className="text-2xl font-extrabold text-gray-900 dark:text-white">{value}</div>
                  <div className="text-xs text-gray-500 dark:text-slate-500 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Hero Image ── */}
          <div className="flex-1 relative max-w-xl w-full">
            <div className="relative rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl dark:shadow-indigo-500/10">
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 dark:from-[#0c111f] via-transparent to-transparent z-10" />
              <img
                src={heroBanner}
                alt="ReactPro hero visual"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 dark:bg-black/60 backdrop-blur-md border border-gray-200 dark:border-white/10 text-xs text-gray-900 dark:text-white font-medium">
                <span className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400 animate-pulse" />
                All systems operational
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ── */}
      <section className="container mx-auto max-w-[1400px] px-6 py-20">
        <div className="text-center mb-14">
          <Typography variant="h4" className="font-bold mb-3" color="text.primary">
            Everything You Need
          </Typography>
          <Typography variant="body1" color="text.secondary" className="max-w-xl mx-auto">
            Carefully selected stack to help you build production-grade apps.
          </Typography>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon, title, desc, color }) => (
            <div
              key={title}
              className="group relative p-8 rounded-3xl border border-theme bg-theme-surface hover:bg-primary/5 transition-all duration-300 hover:-translate-y-1 cursor-default shadow-sm hover:shadow-md"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 text-3xl ${color}`}>
                {icon}
              </div>
              <Typography variant="h6" className="font-bold mb-3" color="text.primary">
                {title}
              </Typography>
              <Typography variant="body2" color="text.secondary" className="leading-relaxed">
                {desc}
              </Typography>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const features = [
  { icon: "⚛️", title: "React 19 + Vite", desc: "Latest React with lightning-fast HMR powered by Vite 7.", color: "bg-cyan-500/10" },
  { icon: "🗄️", title: "Redux Toolkit", desc: "Pre-wired store with redux-persist, slices, and selectors.", color: "bg-indigo-500/10" },
  { icon: "🔐", title: "Auth System", desc: "Full sign-in / sign-up flow with protected route guards.", color: "bg-violet-500/10" },
  { icon: "🎨", title: "Tailwind + MUI", desc: "Best of both worlds — utility-first CSS & polished components.", color: "bg-pink-500/10" },
  { icon: "🔍", title: "React Query", desc: "Server-state management with caching, retries & devtools.", color: "bg-amber-500/10" },
  { icon: "🧪", title: "Vitest + RTL", desc: "Testing pre-configured with coverage reports out of the box.", color: "bg-emerald-500/10" },
];
