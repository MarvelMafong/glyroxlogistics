import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { FiMail, FiLock, FiUser, FiArrowRight } from "react-icons/fi";
import { motion } from "framer-motion";

export default function Signup() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  async function onSubmit(e) {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!fullName || !email || !password) {
      setMsg({ type: "error", text: "Fill all fields to create your account." });
      return;
    }

    if (password.length < 6) {
      setMsg({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });

    setLoading(false);

    if (error) {
      setMsg({ type: "error", text: error.message });
      return;
    }

    // Supabase may require email confirmation depending on settings
    if (data?.user && !data?.session) {
      setMsg({
        type: "success",
        text: "Account created. Check your email to confirm, then login.",
      });
      return;
    }

    navigate("/dashboard", { replace: true });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
      >
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-slate-900">Create account</h1>
          <p className="text-sm text-slate-600 mt-1">
            Create your account to track shipments securely.
          </p>
        </div>

        {msg.text ? (
          <div
            className={`mb-4 text-sm rounded-lg px-3 py-2 border ${
              msg.type === "error"
                ? "bg-rose-50 text-rose-700 border-rose-200"
                : "bg-emerald-50 text-emerald-700 border-emerald-200"
            }`}
          >
            {msg.text}
          </div>
        ) : null}

        <form onSubmit={onSubmit} className="space-y-3">
          <label className="block">
            <span className="text-xs font-medium text-slate-700">Full name</span>
            <div className="mt-1 flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-200">
              <FiUser className="text-slate-500" />
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                type="text"
                placeholder="John Carter"
                className="w-full outline-none text-sm text-slate-900"
              />
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">Email</span>
            <div className="mt-1 flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-200">
              <FiMail className="text-slate-500" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="you@company.com"
                className="w-full outline-none text-sm text-slate-900"
              />
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-slate-700">Password</span>
            <div className="mt-1 flex items-center gap-2 border border-slate-200 rounded-lg px-3 py-2 focus-within:ring-2 focus-within:ring-blue-200">
              <FiLock className="text-slate-500" />
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="Min 6 characters"
                className="w-full outline-none text-sm text-slate-900"
              />
            </div>
          </label>

          <button
            disabled={loading}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 bg-slate-900 text-white rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-slate-800 transition disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create account"}
            <FiArrowRight />
          </button>
        </form>

        <p className="text-sm text-slate-600 mt-5">
          Already have an account?{" "}
          <Link className="text-blue-600 hover:underline" to="/auth/login">
            Login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
