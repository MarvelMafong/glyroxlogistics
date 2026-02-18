import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { supabase } from "../../lib/supabaseClient.js";

const ADMIN_PATH = import.meta.env.VITE_ADMIN_PATH || "/gxr-admin";

export default function AdminGate({ children }) {
  const [state, setState] = useState({ loading: true, ok: false, err: "" });

  useEffect(() => {
    let alive = true;

    (async () => {
      const { data: authData, error: authErr } = await supabase.auth.getUser();
      if (!alive) return;

      if (authErr || !authData?.user) {
        setState({ loading: false, ok: false, err: "" });
        return;
      }

      const userId = authData.user.id;

      const { data: profile, error: profErr } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .maybeSingle();

      if (!alive) return;

      if (profErr) {
        setState({ loading: false, ok: false, err: profErr.message });
        return;
      }

      const role = profile?.role || "";
      setState({ loading: false, ok: role === "admin", err: role ? "" : "No role found for this user." });
    })();

    return () => {
      alive = false;
    };
  }, []);

  if (state.loading) {
    return (
      <div className="section">
        <div className="container" style={{ maxWidth: 520 }}>
          <div className="card" style={{ padding: 16 }}>
            <p className="small-muted" style={{ margin: 0 }}>
              Checking admin access…
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!state.ok) {
    // if logged in but not admin, show error
    if (state.err) {
      return (
        <div className="section">
          <div className="container" style={{ maxWidth: 520 }}>
            <div className="card" style={{ padding: 16 }}>
              <p style={{ margin: 0, color: "crimson" }}>Access denied.</p>
              <p className="small-muted" style={{ marginTop: 8 }}>
                Debug: {state.err}
              </p>
              <a className="btn btn-primary" href={`${ADMIN_PATH}/login`} style={{ marginTop: 12, display: "inline-block" }}>
                Go to admin login
              </a>
            </div>
          </div>
        </div>
      );
    }

    return <Navigate to={`${ADMIN_PATH}/login`} replace />;
  }

  return children;
}
