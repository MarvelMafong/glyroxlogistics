import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

export default function UserProfile() {
  const { user, profile } = useAuth();

  const [fullName, setFullName] = useState(profile?.full_name || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [company, setCompany] = useState(profile?.company || "");

  return (
    <div className="p-6">
      <div className="max-w-3xl">
        <h1 className="text-xl font-semibold text-slate-900">Profile</h1>
        <p className="text-sm text-slate-600 mt-1">
          Your account details and preferences.
        </p>

        <div className="mt-6 grid gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900">Account</h2>
            <div className="mt-3 grid sm:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500">Email</p>
                <p className="text-slate-900 font-medium">{user?.email}</p>
              </div>
              <div>
                <p className="text-slate-500">User ID</p>
                <p className="text-slate-900 font-medium break-all">
                  {user?.id}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Personal info
            </h2>

            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <label className="text-sm">
                <span className="text-slate-600">Full name</span>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="John Carter"
                />
              </label>

              <label className="text-sm">
                <span className="text-slate-600">Phone</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="+237..."
                />
              </label>

              <label className="text-sm sm:col-span-2">
                <span className="text-slate-600">Company</span>
                <input
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="mt-1 w-full border border-slate-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
                  placeholder="Glyrox Logistics"
                />
              </label>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                className="bg-slate-900 text-white rounded-lg px-4 py-2 text-sm hover:bg-slate-800 transition"
                onClick={() => alert("Next step: Save to Supabase profiles table")}
              >
                Save changes
              </button>
              <p className="text-xs text-slate-500">
                Next step will connect this to a real <b>profiles</b> table.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
