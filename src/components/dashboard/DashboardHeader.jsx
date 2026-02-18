import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../context/AuthContext";
import { FiLogOut, FiUser } from "react-icons/fi";

export default function DashboardHeader() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  // Nice display name: metadata full_name if available, else email prefix
  const displayName = useMemo(() => {
    const metaName =
      user?.user_metadata?.full_name ||
      user?.user_metadata?.name ||
      "";

    if (metaName) return metaName;

    const email = user?.email || "";
    if (!email) return "User";
    return email.split("@")[0];
  }, [user]);

  async function logout() {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
    navigate("/auth/login", { replace: true });
  }

  return (
    <header className="px-4 sm:px-6 py-4 border-b border-slate-200 bg-white">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg sm:text-xl font-semibold text-slate-900">
            Welcome back, <span className="text-blue-600">{displayName}</span>
          </h1>
          <p className="text-sm text-slate-500">
            Track and manage your shipments in real time
          </p>

          {user?.email ? (
            <p className="text-xs text-slate-400 mt-1">
              Signed in as <span className="font-medium text-slate-500">{user.email}</span>
            </p>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/dashboard/profile"
            className="inline-flex items-center gap-2 px-3 py-2 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 transition"
            title="Profile"
          >
            <FiUser />
            <span className="hidden sm:inline">Profile</span>
          </Link>

          <button
            onClick={logout}
            disabled={loading}
            className="inline-flex items-center gap-2 px-3 py-2 text-sm bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition disabled:opacity-60"
            title="Logout"
          >
            <FiLogOut />
            <span className="hidden sm:inline">{loading ? "..." : "Logout"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
