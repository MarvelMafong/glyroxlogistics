import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { motion } from "framer-motion";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || "/dashboard";
  const reason = location.state?.reason || "";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogin(e) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message);
      return;
    }

    navigate(from, { replace: true }); // ✅ back to /track if that’s where they came from
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg p-8 shadow-xl"
      >
        <h2 className="text-2xl font-semibold text-white">Login to Glyrox</h2>

        {reason ? (
          <div className="mt-4 text-sm text-amber-300 bg-amber-900/20 border border-amber-800 rounded-md p-3">
            {reason}
          </div>
        ) : null}

        {error && (
          <div className="mt-4 text-sm text-rose-400 bg-rose-900/30 border border-rose-800 rounded-md p-3">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <input
            type="email"
            placeholder="Email address"
            required
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-md py-2 text-sm font-medium transition disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-400 text-center">
          <Link to="/auth/forgot" className="text-indigo-400 hover:text-indigo-300">
            Forgot password?
          </Link>
        </p>

        <p className="mt-4 text-sm text-slate-400 text-center">
          Don’t have an account?{" "}
          <Link to="/auth/register" className="text-indigo-400 hover:text-indigo-300">
            Register
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
