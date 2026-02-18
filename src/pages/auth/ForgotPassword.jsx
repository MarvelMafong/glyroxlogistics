import { useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  async function onSubmit(e) {
    e.preventDefault();
    setMsg({ type: "", text: "" });

    if (!email) {
      setMsg({ type: "error", text: "Enter your email to receive reset link." });
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    setLoading(false);

    if (error) {
      setMsg({ type: "error", text: error.message });
      return;
    }

    setMsg({ type: "success", text: "Reset link sent. Check your email inbox." });
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-lg p-6 shadow-xl"
      >
        <h1 className="text-xl font-semibold text-white">Reset password</h1>
        <p className="text-sm text-slate-400 mt-1">
          Enter your email to receive reset instructions.
        </p>

        {msg.text && (
          <div
            className={`mt-4 text-sm rounded-md px-3 py-2 border ${
              msg.type === "error"
                ? "bg-rose-900/30 text-rose-400 border-rose-800"
                : "bg-emerald-900/30 text-emerald-400 border-emerald-800"
            }`}
          >
            {msg.text}
          </div>
        )}

        <form onSubmit={onSubmit} className="mt-4 space-y-3">
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@company.com"
            className="w-full bg-slate-800 border border-slate-700 rounded-md px-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />

          <button
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-md px-4 py-2.5 text-sm font-medium transition"
          >
            {loading ? "Sending..." : "Send reset link"}
          </button>
        </form>

        <p className="text-sm text-slate-400 mt-5">
          <Link className="text-indigo-400 hover:text-indigo-300" to="/auth/login">
            Back to login
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
