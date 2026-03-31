import { forwardRef } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

// ─────────────────────────────────────────────
// Auth UI Component
// ─────────────────────────────────────────────
export default function AuthComponent({ tab, setTab, signIn, signUp }) {
  return (
    <div className="flex-grow flex items-center justify-center px-4 pb-12 relative overflow-hidden transition-colors duration-300">
      {/* Background glows */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-indigo-600/5 dark:bg-indigo-600/10 blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-[400px] h-[400px] rounded-full bg-violet-600/5 dark:bg-violet-600/10 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl dark:shadow-black/40 shadow-gray-200/50">
          {/* Logo */}
          <Link to="/" className="flex justify-center mb-8">
            <div className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/40">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-400 dark:to-violet-400 bg-clip-text text-transparent">ReactPro</span>
            </div>
          </Link>

          {/* Tab Toggle */}
          <div className="flex rounded-xl bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-1 mb-8">
            <button
              id="tab-signin"
              onClick={() => setTab("signin")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === "signin"
                  ? "bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Sign In
            </button>
            <button
              id="tab-signup"
              onClick={() => setTab("signup")}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                tab === "signup"
                  ? "bg-indigo-600 dark:bg-gradient-to-r dark:from-indigo-600 dark:to-violet-600 text-white shadow-lg shadow-indigo-500/20"
                  : "text-gray-500 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Sign Up
            </button>
          </div>

          {/* Forms */}
          {tab === "signin" ? (
            <SignInForm onSubmit={signIn} switchTab={() => setTab("signup")} />
          ) : (
            <SignUpForm onSubmit={signUp} switchTab={() => setTab("signin")} />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Sign In Form ──────────────────────────────
function SignInForm({ onSubmit, switchTab }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Welcome back</h2>
        <p className="text-gray-600 dark:text-slate-400 text-sm mt-1">Sign in to your account</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          id="signin-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
          })}
        />
        <FormField
          id="signin-password"
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min 6 characters" },
          })}
        />

        <button
          id="btn-submit-signin"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 mt-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Signing in…" : "Sign In"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 dark:text-slate-500 mt-6">
        Don&apos;t have an account?{" "}
        <button onClick={switchTab} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors">
          Sign Up
        </button>
      </p>
    </div>
  );
}

// ── Sign Up Form ──────────────────────────────
function SignUpForm({ onSubmit, switchTab }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create an account</h2>
        <p className="text-gray-600 dark:text-slate-400 text-sm mt-1">Get started for free today</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          id="signup-name"
          label="Full Name"
          type="text"
          placeholder="Shivank Singh"
          error={errors.name?.message}
          {...register("name", {
            required: "Name is required",
            minLength: { value: 2, message: "Name too short" },
          })}
        />
        <FormField
          id="signup-email"
          label="Email address"
          type="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            pattern: { value: /\S+@\S+\.\S+/, message: "Invalid email" },
          })}
        />
        <FormField
          id="signup-password"
          label="Password"
          type="password"
          placeholder="Min. 6 characters"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "Min 6 characters" },
          })}
        />

        <button
          id="btn-submit-signup"
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 mt-2 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40 transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Creating account…" : "Create Account"}
        </button>
      </form>

      <p className="text-center text-sm text-gray-500 dark:text-slate-500 mt-6">
        Already have an account?{" "}
        <button onClick={switchTab} className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium transition-colors">
          Sign In
        </button>
      </p>
    </div>
  );
}

// ── Reusable Form Field ───────────────────────
const FormField = forwardRef(function FormField(
  { id, label, type, placeholder, error, ...rest },
  ref,
) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        ref={ref}
        {...rest}
        className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-white/5 border text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-slate-600 text-sm transition-all duration-200 outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/60 ${
          error ? "border-red-500/50 focus:ring-red-500/30" : "border-gray-200 dark:border-white/10 hover:border-indigo-200 dark:hover:border-white/20"
        }`}
      />
      {error && <p className="text-red-500 dark:text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
});
